import { useState, useEffect } from "react";

import {
    getAllProducts,
    addProduct,
    updateProduct,
    deleteProduct
} from "./services/allApi";

function Home() {

    const [products, setProducts] = useState([]);

    
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [category, setCategory] = useState("");
    const [stock,setStock]=useState("");
    const [addedDate,setAddedDate]=useState("");

  
    const [selectedId, setSelectedId] = useState(null);

  
    const [search, setSearch] = useState("");

    const [selectedCategory, setSelectedCategory] = useState("all");

    useEffect(() => {
        const loadProducts = async () => {
            try {
                const response = await getAllProducts();
                setProducts(response.data);
            }
            catch (error) {
                console.error(error);
                window.alert(
                    `Failed to load products: ${error.response?.data?.message || error.message}`
                );
            }
        };

        void loadProducts();
    }, []);

    const handleAddProduct = async (e) => {
        e.preventDefault();

        const reqBody = {
            name: name,
            price: Number(price),
            category: category,
            stock:stock,
            addedDate:addedDate

        };

        try {
            const response = await addProduct(reqBody);

            alert("Product Added Successfully!");

            setProducts((prev) => [
                response.data,
                ...prev
            ]);

            setName("");
            setPrice("");
            setCategory("");
            setStock("");
            setAddedDate("");
        }
        catch (error) {
            console.error(error);
            window.alert(
                `Failed to add product: ${error.response?.data?.message || error.message}`
            );
        }
    };

    
    const handleEdit = (item) => {
        setSelectedId(item._id);
        setName(item.name);
        setPrice(item.price);
        setCategory(item.category);
        setStock(item.stock);
        setAddedDate(String(item.addedDate ?? "").slice(0, 10));

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    const handleUpdate = async (e) => {
        e.preventDefault();

        const reqBody = {
            name: name,
            price: Number(price),
            category: category,
            stock:stock,
            addedDate:addedDate
        };

        try {
            const response = await updateProduct(selectedId, reqBody);

            alert("Product Updated Successfully!");

            setProducts((prev) =>
                prev.map((item) =>
                    item._id === selectedId
                        ? { ...item, ...response.data }
                        : item
                )
            );

            setSelectedId(null);
            setName("");
            setPrice("");
            setCategory("");
            setStock("");
            setAddedDate("");
        }
        catch (error) {
            console.log(error);
        }
    };

 
    const handleDelete = async (id) => {

        if (!window.confirm("Are you sure you want to delete this product?")) {
            return;
        }

        try {
            await deleteProduct(id);

            alert("Product Deleted Successfully!");

            setProducts((prev) =>
                prev.filter((item) => item._id !== id)
            );
        }
        catch (error) {
            console.log(error);
        }
    };

 
    const handleCancel = () => {
            setSelectedId(null);
            setName("");
            setPrice("");
            setCategory("");
            setStock("");
            setAddedDate("");
    };

    const filteredProducts = products

        .filter((item) =>
            item.name.toLowerCase().includes(search.toLowerCase())
        )

        .filter((item) =>
            selectedCategory === "all" ||
            item.category.toLowerCase() === selectedCategory
        );

    
    const categories = [...new Set(
        products.map(item => item.category)
    )];

    return (

        <div className="min-h-screen bg-slate-50">

            
            <nav className="bg-white border-b border-slate-200 px-5 md:px-10 py-4">

                <div className="max-w-7xl mx-auto flex justify-between items-center">

                    <div className="flex items-center gap-3">

                        <div className="w-11 h-11 bg-black rounded-xl flex items-center justify-center text-white text-xl font-bold">
                            Inv
                        </div>

                        <div>
                            <h1 className="text-xl font-bold text-slate-800">
                                Product.inv
                            </h1>

                            <p className="text-xs text-slate-500">
                                product inventory Management System
                            </p>
                        </div>

                    </div>

                    <div className="flex items-center gap-3">

                        <div className="hidden sm:block text-right">
                            <p className="text-sm font-semibold text-slate-800">
                                Administrator
                            </p>

                            <p className="text-xs text-slate-500">
                                Admin Dashboard
                            </p>
                        </div>

                        <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center font-bold">
                            Adm
                        </div>

                    </div>

                </div>

            </nav>


            <main className="max-w-7xl mx-auto px-4 md:px-8 py-8">

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">

                    <div>
                        <p className="text-slate-900 font-semibold text-sm mb-2">
                            OVERVIEW
                        </p>

                        <h1 className="text-3xl font-bold text-slate-800">
                            product Dashboard
                        </h1>

                        <p className="text-slate-500 mt-2">
                            Manage your products and their information.
                        </p>
                    </div>

                    <div className="bg-slate-100 text-slate-800 px-4 py-3 rounded-xl text-sm font-semibold">
                        ● System Active
                    </div>

                </div>


               
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">

                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">

                        <div className="flex justify-between items-center">

                            <div>
                                <p className="text-slate-500 text-sm">
                                    Total Products
                                </p>

                                <h2 className="text-3xl font-bold text-slate-800 mt-2">
                                    {products.length}
                                </h2>
                            </div>

                            

                        </div>

                    </div>


                    
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">

                        <div className="flex justify-between items-center">

                            <div>
                                <p className="text-slate-500 text-sm">
                                    Total Categories
                                </p>

                                <h2 className="text-3xl font-bold text-slate-800 mt-2">
                                    {categories.length}
                                </h2>
                            </div>


                        </div>

                    </div>


                   
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">

                        <div className="flex justify-between items-center">

                            <div>
                                <p className="text-slate-500 text-sm">
                                    System Status
                                </p>

                                <h2 className="text-xl font-bold text-slate-900 mt-2">
                                    Active
                                </h2>
                            </div>

                        </div>

                    </div>

                </div>


            
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 md:p-8 mb-8">

                    <div className="flex justify-between items-center mb-7">

                        <div>
                            <h2 className="text-xl font-bold text-slate-800">
                                {selectedId ? "Update Product" : "Add New Product"}
                            </h2>

                            <p className="text-sm text-slate-500 mt-1">
                                Fill in the product details below.
                            </p>
                        </div>

                        

                    </div>


                    <form onSubmit={selectedId ? handleUpdate : handleAddProduct}>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

                            
                            <div>

                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    Product Name
                                </label>

                                <input
                                    type="text"
                                    placeholder="Enter product name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                    className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-slate-200 focus:border-slate-900 transition"
                                />

                            </div>


                            
                            <div>

                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    Price
                                </label>

                                <input
                                    type="number"
                                    placeholder="Enter price"
                                    value={price}
                                    onChange={(e) => setPrice(e.target.value)}
                                    required
                                    min="1"
                                    className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-slate-200 focus:border-slate-900 transition"
                                />

                            </div>


                           
                            <div>

                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    Category
                                </label>

                                <input
                                    type="text"
                                    placeholder="Enter category"
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                    required
                                    className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-slate-200 focus:border-slate-900 transition"
                                />

                            </div>
                            <div>

                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    Stock
                                </label>

                                <input
                                    type="text"
                                    placeholder="Enter stock availability"
                                    value={stock}
                                    onChange={(e) => setStock(e.target.value)}
                                    required
                                    className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-slate-200 focus:border-slate-900 transition"
                                />

                            </div>

                            <div>

                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    Added Date
                                </label>

                                <input
                                    type="date"
                                    value={addedDate}
                                    onChange={(e) => setAddedDate(e.target.value)}
                                    required
                                    className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-slate-200 focus:border-slate-900 transition"
                                />

                            </div>

                        </div>


                    
                        <div className="flex justify-end gap-3 mt-7">

                            {selectedId && (

                                <button
                                    type="button"
                                    onClick={handleCancel}
                                    className="px-5 py-3 rounded-xl border border-slate-200 text-slate-600 font-semibold hover:bg-slate-50 transition"
                                >
                                    Cancel
                                </button>

                            )}

                            <button
                                type="submit"
                                className="bg-black hover:bg-slate-800 text-white px-6 py-3 rounded-xl font-semibold shadow-sm transition"
                            >
                                {selectedId ? "Update Product" : "+ Add Product"}
                            </button>

                        </div>

                    </form>

                </div>


                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

                    
                    <div className="p-6 md:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

                        <div>
                            <h2 className="text-xl font-bold text-slate-800">
                                All Products
                            </h2>

                            <p className="text-sm text-slate-500 mt-1">
                                View, search and manage product records.
                            </p>
                        </div>


                      
                        <div className="flex flex-col sm:flex-row gap-3">

                            <input
                                type="text"
                                placeholder="🔍 Search products..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-slate-900 focus:ring-2 focus:ring-slate-200 w-full sm:w-64"
                            />


                            
                            <select
                                value={selectedCategory}
                                onChange={(e) => setSelectedCategory(e.target.value)}
                                className="border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-slate-900 bg-white"
                            >

                                <option value="all">
                                    All products
                                </option>

                                {categories.map((item, index) => (

                                    <option
                                        key={index}
                                        value={item.toLowerCase()}
                                    >
                                        {item}
                                    </option>

                                ))}

                            </select>

                        </div>

                    </div>


                    
                    <div className="overflow-x-auto">

                        <table className="w-full text-left">

                            <thead className="bg-slate-50 text-slate-500 text-xs uppercase">

                                <tr>
                                    <th className="px-6 py-4">No.</th>
                                    <th className="px-6 py-4">Products</th>
                                    <th className="px-6 py-4">Price</th>
                                    <th className="px-6 py-4">Category</th>
                                    <th className="px-6 py-4">Stock</th>
                                    <th className="px-6 py-4">Added Date</th>
                                    <th className="px-6 py-4">Actions</th>
                                </tr>

                            </thead>


                            <tbody className="divide-y divide-slate-100">

                                {filteredProducts .length > 0 ? (

                                    filteredProducts.map((item, index) => (

                                        <tr
                                            key={item._id}
                                            className="hover:bg-slate-50 transition"
                                        >

                                            <td className="px-6 py-4 text-slate-500">
                                                {index + 1}
                                            </td>


                                            <td className="px-6 py-4">

                                                <div className="flex items-center gap-3">

                                                    <div className="w-10 h-10 bg-slate-100 text-slate-700 rounded-full flex items-center justify-center font-bold">
                                                        {item.name.charAt(0).toUpperCase()}
                                                    </div>

                                                    <span className="font-semibold text-slate-800">
                                                        {item.name}
                                                    </span>

                                                </div>

                                            </td>


                                            <td className="px-6 py-4 text-slate-600">
                                                {item.price} rupees
                                            </td>


                                            <td className="px-6 py-4">

                                                <span className="bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full text-xs font-semibold">
                                                    {item.category}
                                                </span>

                                            </td>

                                            <td className="px-6 py-4 text-slate-600">
                                                {item.stock}
                                            </td>

                                            <td className="px-6 py-4 text-slate-600">
                                                {String(item.addedDate ?? "").slice(0, 10)}
                                            </td>

                                            <td className="px-6 py-4">

                                                <div className="flex gap-2">

                                                    <button
                                                        onClick={() => handleEdit(item)}
                                                        className="bg-blue-50 text-blue-600 hover:bg-blue-100 px-4 py-2 rounded-lg text-sm font-semibold transition"
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        onClick={() => handleDelete(item._id)}
                                                        className="bg-red-50 text-red-600 hover:bg-red-100 px-4 py-2 rounded-lg text-sm font-semibold transition"
                                                    >
                                                        Delete
                                                    </button>

                                                </div>

                                            </td>

                                        </tr>

                                    ))

                                ) : (

                                    <tr>

                                        <td colSpan="7" className="text-center py-12">


                                            <h3 className="font-semibold text-slate-700">
                                                No Products Found!
                                            </h3>

                                            <p className="text-sm text-slate-500 mt-2">
                                                Try another search or add a new product.
                                            </p>

                                        </td>

                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>


                  
                    <div className="border-t border-slate-100 px-6 py-4 text-sm text-slate-500">

                        Showing {filteredProducts.length} of {products.length} products

                    </div>

                </div>


                <footer className="text-center text-slate-400 text-sm mt-8">
                    © 2026 Productinv All rights reserved.
                </footer>

            </main>

        </div>

    );

}

export default Home;
