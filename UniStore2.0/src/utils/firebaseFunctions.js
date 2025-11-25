import { signInWithPopup, signOut } from "firebase/auth";
import { 
  doc, setDoc, getDoc, deleteDoc, collection, addDoc, getDocs, 
  query, orderBy, updateDoc, arrayUnion, arrayRemove, where, writeBatch 
} from "firebase/firestore";
import { auth, googleProvider, db } from "../firebase";

// --- AUTH ---
export const loginWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;
    
    const userRef = doc(db, "users", user.uid);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) {
      await setDoc(userRef, {
        uid: user.uid,
        name: user.displayName,
        email: user.email,
        avatar: user.photoURL,
        hostel: "KP-1", 
        room: "",
        createdAt: new Date()
      });
    }
    
    return {
      uid: user.uid,
      id: user.uid,
      name: user.displayName,
      email: user.email,
      avatar: user.photoURL,
      ...(userSnap.exists() ? userSnap.data() : { hostel: "KP-1" })
    };
  } catch (error) {
    console.error("Login Error:", error);
    throw error;
  }
};

export const logoutUser = async () => {
  await signOut(auth);
};

// --- ITEMS ---
export const fetchItems = async () => {
  const q = query(collection(db, "items"), orderBy("timestamp", "desc"));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ ...doc.data(), id: doc.id }));
};

export const addItemToDb = async (itemData) => {
  // eslint-disable-next-line no-unused-vars
  const { id, ...cleanData } = itemData; 
  const docRef = await addDoc(collection(db, "items"), cleanData);
  return { id: docRef.id, ...cleanData };
};

export const deleteItemFromDb = async (itemId) => {
    await deleteDoc(doc(db, "items", itemId));
};

// FIX: Now accepts userName to store it for display
export const toggleInterestInDb = async (itemId, userId, userName) => {
  if (!itemId || !userId) return;
  const itemRef = doc(db, "items", itemId);
  const itemSnap = await getDoc(itemRef);
  
  if (itemSnap.exists()) {
    const data = itemSnap.data();
    const interestedIds = data.interestedUserIds || [];
    const interestedUsers = data.interestedUsers || []; // Array of objects {uid, name}
    
    if (interestedIds.includes(userId)) {
      // Remove ID from array
      // Remove Object from User Array (need to filter manually since objects are unique references)
      const newUsers = interestedUsers.filter(u => u.uid !== userId);
      
      await updateDoc(itemRef, { 
          interestedUserIds: arrayRemove(userId),
          interestedUsers: newUsers
      });
    } else {
      // Add ID and Object
      await updateDoc(itemRef, { 
          interestedUserIds: arrayUnion(userId),
          interestedUsers: arrayUnion({ uid: userId, name: userName || "Student" })
      });
    }
  }
};

// --- CHEFS ---
export const fetchChefs = async () => {
    const q = query(collection(db, "chefs")); 
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ ...doc.data(), id: doc.id }));
};

export const addChefToDb = async (chefData) => {
    const docRef = await addDoc(collection(db, "chefs"), chefData);
    return { id: docRef.id, ...chefData };
};

export const deleteChefFromDb = async (chefId, sellerId) => {
    const batch = writeBatch(db);
    const chefRef = doc(db, "chefs", chefId);
    batch.delete(chefRef);

    const ordersRef = collection(db, "orders");
    const q = query(
        ordersRef, 
        where("sellerId", "==", sellerId), 
        where("type", "==", "nitebite")
    );
    
    const orderSnap = await getDocs(q);
    orderSnap.forEach((doc) => {
        batch.delete(doc.ref);
    });

    await batch.commit();
};

// --- ORDERS ---
export const addOrderToDb = async (orderData) => {
    const docRef = await addDoc(collection(db, "orders"), orderData);
    return { id: docRef.id, ...orderData };
};

export const fetchOrders = async (userId) => {
    const ordersRef = collection(db, "orders");
    
    const q1 = query(ordersRef, where("buyerId", "==", userId));
    const snap1 = await getDocs(q1);
    const myBought = snap1.docs.map(doc => ({ ...doc.data(), id: doc.id }));

    const q2 = query(ordersRef, where("sellerId", "==", userId));
    const snap2 = await getDocs(q2);
    const mySold = snap2.docs.map(doc => ({ ...doc.data(), id: doc.id }));

    return { bought: myBought, sold: mySold };
};

export const deleteOrderFromDb = async (orderId) => {
    await deleteDoc(doc(db, "orders", orderId));
};

export const updateUserProfile = async (uid, data) => {
  const userRef = doc(db, "users", uid);
  await updateDoc(userRef, data);
};