import { useState, useEffect } from "react";
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    updateProfile,
    setPersistence,
    browserLocalPersistence,
    browserSessionPersistence
} from "firebase/auth";
import type { User } from "firebase/auth";
import { auth } from "../firebase";

interface AuthUser {
    uid: string;
    displayName: string | null;
    email: string | null;
}

const getUserData = (user: User): AuthUser => ({
    uid: user.uid,
    displayName: user.displayName,
    email: user.email
});

const useAuth = () => {

    const [user, setUser] = useState<AuthUser | null>(null);
    const [authLoading, setAuthLoading] = useState(true);

    useEffect(() => {

        const unsubscribe = onAuthStateChanged(auth, currentUser => {

            setUser(
                currentUser ? getUserData(currentUser) : null
            );

            setAuthLoading(false);

        });

        return unsubscribe;

    }, []);

    const login = async (
        email: string,
        password: string,
        rememberMe: boolean
    ) => {

        await setPersistence(
            auth,
            rememberMe
                ? browserLocalPersistence
                : browserSessionPersistence
        );

        await signInWithEmailAndPassword(
            auth,
            email,
            password
        );
    };

    const signUp = async (
        name: string,
        email: string,
        password: string
    ) => {

        await setPersistence(auth, browserSessionPersistence);

        const userCredential = await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );

        await updateProfile(userCredential.user, {
            displayName: name
        });

        setUser(getUserData(userCredential.user));
    };

    const updateName = async (name: string) => {

        const currentUser = auth.currentUser;

        if (!currentUser) {
            throw new Error("You must be signed in.");
        }

        await updateProfile(currentUser, {
            displayName: name.trim()
        });

        if (auth.currentUser?.uid === currentUser.uid) {
            setUser(getUserData(currentUser));
        }
    };

    const logout = async () => {

        await signOut(auth);

    };

    return {
        user,
        authLoading,
        login,
        signUp,
        logout,
        updateName
    };
};

export default useAuth;