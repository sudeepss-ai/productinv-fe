
import axiosConfig from "./AxiosConfig";
import { baseURL } from "./baseUrl";


export const getAllProducts = async () => {
    return await axiosConfig(
        "GET",
        `${baseURL}/products`,
        "",
        ""
    );
};


export const addProduct = async (data) => {
    return await axiosConfig(
        "POST",
        `${baseURL}/products`,
        data,
        ""
    );
};


export const updateProduct = async (id, data) => {
    return await axiosConfig(
        "PUT",
        `${baseURL}/products/${id}`,
        data,
        ""
    );
};

export const deleteProduct= async (id) => {
    return await axiosConfig(
        "DELETE",
        `${baseURL}/products/${id}`,
        "",
        ""
    );
};
