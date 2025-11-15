import AsyncStorage from "@react-native-async-storage/async-storage";
import { useState, useEffect } from "react";

export interface Category {
    id: string;
    description: string;
    color: string;
    icon: string;
    created_at: string;
    updated_at: string;
    user_id: string;
}

export default function useCategories() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    const fetchCategories = async () => {
        setLoading(true);
        try {
            const token = await AsyncStorage.getItem("token");
            const response = await fetch("http://192.168.0.103:8000/api/categories", {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`,
                    Accept: "application/json",
                },
            });

            const data = await response.json();

            if (!response.ok) throw new Error(data?.message || "Erro ao buscar categorias");

            setCategories(data);

            return data;
        } catch (err) {
            console.error((err as any)?.message || "Erro ao buscar categorias");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    return { categories, loading, fetchCategories };
}
