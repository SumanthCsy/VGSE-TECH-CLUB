import { db } from './firebase';
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc, query, orderBy, Timestamp } from '@firebase/firestore';

// Activity interface
export interface Activity {
  id: string;
  title: string;
  description: string;
  image_url: string | null;
  category: string;
  date: string;
  created_at: Timestamp;
}

// Service interface
export interface Service {
  id: string;
  name: string;
  description: string;
  image_url: string | null;
  url: string;
  created_at: Timestamp;
}

// Link interface
export interface Link {
  id: string;
  title: string;
  url: string;
  created_at: Timestamp;
}

// Simplified error handler
const handleFirebaseError = (operation: string, error: any) => {
  console.error(`Firebase ${operation} error:`, error);
  // Don't throw, just return a rejected promise so the caller can handle it
  return Promise.reject(new Error(`Failed to ${operation}: ${error.message || error}`));
};

// Activities CRUD operations
export const addActivity = async (activity: Omit<Activity, 'id' | 'created_at'>): Promise<string> => {
  try {
    const docRef = await addDoc(collection(db, 'activities'), {
      ...activity,
      created_at: Timestamp.now()
    });
    return docRef.id;
  } catch (error) {
    return handleFirebaseError('add activity', error);
  }
};

export const getActivities = async (): Promise<Activity[]> => {
  try {
    const q = query(collection(db, 'activities'), orderBy('created_at', 'desc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        title: data.title,
        description: data.description,
        image_url: data.image_url,
        category: data.category,
        date: data.date,
        created_at: data.created_at
      } as Activity;
    });
  } catch (error) {
    handleFirebaseError('fetch activities', error);
    return []; // fallback return
  }
};

export const updateActivity = async (id: string, activity: Partial<Activity>): Promise<void> => {
  try {
    const activityRef = doc(db, 'activities', id);
    await updateDoc(activityRef, activity);
  } catch (error) {
    return handleFirebaseError('update activity', error);
  }
};

export const deleteActivity = async (id: string): Promise<void> => {
  try {
    await deleteDoc(doc(db, 'activities', id));
  } catch (error) {
    return handleFirebaseError('delete activity', error);
  }
};

// Services CRUD operations
export const addService = async (service: Omit<Service, 'id' | 'created_at'>): Promise<string> => {
  try {
    const docRef = await addDoc(collection(db, 'services'), {
      ...service,
      created_at: Timestamp.now()
    });
    return docRef.id;
  } catch (error) {
    return handleFirebaseError('add service', error);
  }
};

export const getServices = async (): Promise<Service[]> => {
  try {
    const q = query(collection(db, 'services'), orderBy('created_at', 'desc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        name: data.name,
        description: data.description,
        image_url: data.image_url,
        url: data.url,
        created_at: data.created_at
      } as Service;
    });
  } catch (error) {
    handleFirebaseError('fetch services', error);
    return []; // fallback return
  }
};

export const updateService = async (id: string, service: Partial<Service>): Promise<void> => {
  try {
    const serviceRef = doc(db, 'services', id);
    await updateDoc(serviceRef, service);
  } catch (error) {
    return handleFirebaseError('update service', error);
  }
};

export const deleteService = async (id: string): Promise<void> => {
  try {
    await deleteDoc(doc(db, 'services', id));
  } catch (error) {
    return handleFirebaseError('delete service', error);
  }
};

// Links CRUD operations
export const addLink = async (link: Omit<Link, 'id' | 'created_at'>): Promise<string> => {
  try {
    const docRef = await addDoc(collection(db, 'links'), {
      ...link,
      created_at: Timestamp.now()
    });
    return docRef.id;
  } catch (error) {
    return handleFirebaseError('add link', error);
  }
};

export const getLinks = async (): Promise<Link[]> => {
  try {
    const q = query(collection(db, 'links'), orderBy('created_at', 'desc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        title: data.title,
        url: data.url,
        created_at: data.created_at
      } as Link;
    });
  } catch (error) {
    handleFirebaseError('fetch links', error);
    return []; // fallback return
  }
};

export const updateLink = async (id: string, link: Partial<Link>): Promise<void> => {
  try {
    const linkRef = doc(db, 'links', id);
    await updateDoc(linkRef, link);
  } catch (error) {
    return handleFirebaseError('update link', error);
  }
};

export const deleteLink = async (id: string): Promise<void> => {
  try {
    await deleteDoc(doc(db, 'links', id));
  } catch (error) {
    return handleFirebaseError('delete link', error);
  }
};