import { auth } from "@/firebase.config";

import {
  createUserWithEmailAndPassword,
  getAuth,
  signInWithEmailAndPassword,
} from "firebase/auth";

const signUp = (email: string, password: string) => {
  return createUserWithEmailAndPassword(auth, email, password);
};

const signIn = (email: string, password: string) => {
  return signInWithEmailAndPassword(auth, email, password);
};

const currentUser = () => {
  const auth = getAuth();
  const user = auth.currentUser;
  if (user) {
    console.log("Current user email:", user.email);
  }
  return user;
};

export { signUp, signIn, currentUser };
