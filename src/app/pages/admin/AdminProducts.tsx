import { useState, useEffect } from 'react';
import {
  Search,
  Plus,
  Edit,
  Trash2,
  Eye,
  AlertCircle,
  Upload,
  FileSpreadsheet,
  X
} from "lucide-react";
// import { mockProducts } from '../../data/mockData';
import {
  getAllProducts,
  deleteProduct
} from "../../../lib/queries/adminProduct";import Papa from 'papaparse';
import { bulkInsertProducts } from "../../../lib/queries/adminProduct";
import { toast } from "sonner";

export const AdminProducts = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
   const [selectedFile, setSelectedFile] = useState<File | null>(null);
   const [showUploadModal, setShowUploadModal] = useState(false);
   const [fileError, setFileError] = useState('');
   const [uploading, setUploading] = useState(false);
   const [products, setProducts] = useState<any[]>([]);
const [loading, setLoading] = useState(true);
const [selectedColor, setSelectedColor] =
  useState<any>(null);

const [selectedImage, setSelectedImage] =
  useState("");

const [selectedProduct, setSelectedProduct] =
  useState<any | null>(null);

  const loadProducts = async () => {
  try {
    setLoading(true);

    const data = await getAllProducts();

    setProducts(data);
  } catch (error) {
    console.error(error);

    toast.error("Failed to load products");
  } finally {
    setLoading(false);
  }
};

useEffect(() => {
  loadProducts();
}, []);

const handleDeleteProduct = async (
  id: string
) => {
  try {
    const loadingToast =
      toast.loading("Deleting product...");

    await deleteProduct(id);

    // setProducts(prev =>
    //   prev.filter(p => p.id !== id)
    // );
    console.log("Deleting:", id);

setProducts(prev => {
  const updated = prev.filter(p => p.id !== id);

  console.log("Before:", prev.length);
  console.log("After:", updated.length);

  return updated;
});

    toast.success(
      "Product deleted successfully",
      {
        id: loadingToast,
      }
    );
  } catch (error: any) {
    toast.error(
      error?.message ||
        "Failed to delete product"
    );
  }
};

const handleUpload = async () => {
  if (!selectedFile) return;

  const loadingToast = toast.loading("Uploading products...");

  try {
    setUploading(true);

    Papa.parse(selectedFile, {
      header: true,
      skipEmptyLines: true,

      complete: async (results) => {
        try {
          const rows = results.data as any[];

          await bulkInsertProducts(rows);

          await loadProducts();

          toast.success(
            `${rows.length} products uploaded successfully.`,
            {
              id: loadingToast,
            }
          );

          setSelectedFile(null);
          setShowUploadModal(false);

        } catch (error: any) {
          console.error(error);

          toast.error(
            error?.message || "Failed to upload products.",
            {
              id: loadingToast,
            }
          );
        } finally {
          setUploading(false);
        }
      },

      error: (error) => {
        console.error(error);

        toast.error("CSV parsing failed.", {
          id: loadingToast,
        });

        setUploading(false);
      },
    });

  } catch (error: any) {
    console.error(error);

    toast.error(
      error?.message || "Something went wrong.",
      {
        id: loadingToast,
      }
    );

    setUploading(false);
  }
};

const filteredProducts = products.filter(
  (product) => {

    const matchesSearch =
      product.title
        ?.toLowerCase()
        .includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === "all" ||
      product.category === selectedCategory;

    return (
      matchesSearch &&
      matchesCategory
    );
  }
);

  return (
    <div>
      {selectedProduct && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">

    <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">

      <div className="p-6 border-b flex justify-between items-center">

        <h2 className="text-2xl font-bold">
          Product Details
        </h2>

        <button
          onClick={() =>
            setSelectedProduct(null)
          }
        >
          <X />
        </button>

      </div>

    <div className="p-6">

  <div className="grid md:grid-cols-2 gap-8">

    {/* Product Image */}
    <div>

      <div className="bg-gray-50 rounded-2xl h-[500px] flex items-center justify-center border">

        <img
          src={selectedImage}
          alt={selectedProduct.title}
          className="max-h-full max-w-full object-contain"
        />

      </div>

    </div>

    {/* Product Details */}
    <div>

      <h2 className="text-3xl font-bold">
        {selectedProduct.title}
      </h2>

      <p className="text-gray-500 capitalize mt-1">
        {selectedProduct.category}
      </p>

      <div className="mt-4">

        <p className="text-3xl font-bold text-purple-600">
          ₹{selectedProduct.price}
        </p>

        {selectedProduct.discount_price && (
          <p className="text-lg text-green-600">
            Discount Price: ₹
            {selectedProduct.discount_price}
          </p>
        )}

      </div>

      <div className="mt-4 flex gap-4">

        <div>
          <span className="text-gray-500">
            Gender:
          </span>

          <span className="ml-2 font-medium capitalize">
            {selectedProduct.gender}
          </span>
        </div>

        <div>
          <span className="text-gray-500">
            Stock:
          </span>

          <span className="ml-2 font-medium">
            {selectedProduct.stock}
          </span>
        </div>

      </div>

      {/* Colors */}
      <div className="mt-8">

        <h3 className="font-semibold mb-3">
          Colors
        </h3>

        <div className="flex gap-3 flex-wrap">

          {selectedProduct.colors?.map(
            (color: any) => (
              <button
                key={color.name}
                onClick={() => {
                  setSelectedColor(color);

                  setSelectedImage(
                    color.images?.[0]
                  );
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl border-2 transition-all ${
                  selectedColor?.name ===
                  color.name
                    ? "border-purple-600 bg-purple-50"
                    : "border-gray-200 hover:border-gray-400"
                }`}
              >
                <div
                  className="w-5 h-5 rounded-full border"
                  style={{
                    backgroundColor:
                      color.hex,
                  }}
                />

                <span>
                  {color.name}
                </span>

              </button>
            )
          )}

        </div>

      </div>

      {/* Sizes */}
      <div className="mt-8">

        <h3 className="font-semibold mb-3">
          Sizes
        </h3>

        <div className="flex gap-2 flex-wrap">

          {selectedProduct.sizes?.map(
            (size: string) => (
              <span
                key={size}
                className="px-4 py-2 border rounded-lg bg-gray-50"
              >
                {size}
              </span>
            )
          )}

        </div>

      </div>

      {/* Description */}
      <div className="mt-8">

        <h3 className="font-semibold mb-2">
          Description
        </h3>

        <p className="text-gray-600 leading-relaxed">
          {selectedProduct.description}
        </p>

      </div>

      {/* Badges */}
      <div className="mt-8 flex gap-3 flex-wrap">

        {selectedProduct.is_featured && (
          <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
            Featured Product
          </span>
        )}

        {selectedProduct.is_trending && (
          <span className="px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium">
            Trending Product
          </span>
        )}

      </div>

    </div>

  </div>

</div>

    </div>

  </div>
)}
  {showUploadModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">

    <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">

      {/* Header */}
      <div className="bg-gradient-to-r from-[#7C3AED] to-[#9333EA] p-6 text-white flex items-center justify-between">

        <div>
          <h2 className="text-2xl font-bold">
            Upload Products
          </h2>

          <p className="text-purple-100 mt-1">
            Import products from CSV file
          </p>
        </div>

        <button
          onClick={() => {
            setShowUploadModal(false);
            setSelectedFile(null);
            setFileError('');
          }}
          className="p-2 hover:bg-white/20 rounded-xl transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

      </div>

      {/* Body */}
      <div className="p-6">

        {/* Upload Area - Hide Once File Selected */}
        {!selectedFile && (
          <div className="mb-6">

            <div className="border-2 border-dashed border-purple-200 rounded-2xl p-10 text-center hover:border-[#7C3AED] hover:bg-purple-50 transition-all">

              <input
                type="file"
                accept=".csv"
                multiple={false}
                className="hidden"
                id="csv-upload"
                onChange={(e) => {
                  setFileError('');

                  const files = e.target.files;

                  if (!files || files.length === 0) return;

                  if (files.length > 1) {
                    setFileError(
                      'Only one CSV file can be uploaded at a time.'
                    );
                    e.target.value = '';
                    return;
                  }

                  const file = files[0];

                  if (!file.name.toLowerCase().endsWith('.csv')) {
                    setFileError('Please upload a CSV file only.');
                    e.target.value = '';
                    return;
                  }

                  setSelectedFile(file);
                }}
              />

              <label
                htmlFor="csv-upload"
                className="cursor-pointer block"
              >
                <Upload className="w-14 h-14 text-[#7C3AED] mx-auto mb-4" />

                <h3 className="font-semibold text-lg text-gray-900">
                  Upload CSV File
                </h3>

                <p className="text-gray-500 mt-2">
                  Select your product CSV file
                </p>

                <p className="text-sm text-gray-400 mt-1">
                  Only one file allowed
                </p>

              </label>

            </div>

            {fileError && (
              <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
                {fileError}
              </div>
            )}

          </div>
        )}

        {/* Selected File Card */}
        {selectedFile && (
          <div className="bg-green-50 border border-green-200 rounded-2xl p-4 mb-6">

            <div className="flex items-center gap-3">

              <div className="p-3 bg-green-100 rounded-xl">
                <FileSpreadsheet className="w-6 h-6 text-green-600" />
              </div>

              <div className="flex-1">
                <p className="font-semibold text-green-800">
                  {selectedFile.name}
                </p>

                <p className="text-sm text-green-600">
                  {(selectedFile.size / 1024).toFixed(2)} KB
                </p>

                <p className="text-xs text-green-500 mt-1">
                  Ready for upload
                </p>
              </div>

              <button
                onClick={() => {
                  setSelectedFile(null);
                  setFileError('');
                }}
                className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg text-sm font-medium transition-colors"
              >
                Remove
              </button>

            </div>

          </div>
        )}

        {/* Instructions */}
        <div className="bg-gray-50 rounded-2xl p-4 mb-6">

          <h4 className="font-semibold mb-2">
            CSV Requirements
          </h4>

          <ul className="text-sm text-gray-600 space-y-1">
            <li>• First row must contain column headers</li>
            <li>• Images separated using |</li>
            <li>• Sizes separated using |</li>
            <li>• Colors format: Name:Hex:ImageUrl</li>
            <li>• Only one CSV file can be uploaded at a time</li>
            <li>• Supports bulk product import</li>
          </ul>

        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3">

          <button
            onClick={() => {
              setShowUploadModal(false);
              setSelectedFile(null);
              setFileError('');
            }}
            className="px-5 py-3 border border-gray-300 rounded-xl font-medium hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>

            <button
  disabled={!selectedFile || uploading}
  onClick={handleUpload}
  className={`px-6 py-3 rounded-xl font-semibold text-white transition-all ${
    selectedFile && !uploading
      ? "bg-[#7C3AED] hover:bg-[#6D28D9] shadow-lg shadow-purple-200"
      : "bg-gray-300 cursor-not-allowed"
  }`}
>
  {uploading ? "Uploading..." : "Upload Products"}
</button>

        </div>

      </div>

    </div>

  </div>
)}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold">Products</h1>
          <p className="text-gray-600">{products.length} total products</p>
        </div>
        <button  onClick={() => setShowUploadModal(true)} className="px-6 py-3 bg-[#7C3AED] text-white rounded-xl font-semibold hover:bg-[#6D28D9] transition-colors flex items-center gap-2">
          <Plus className="w-5 h-5" />
          Add Product
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#7C3AED]"
            />
          </div>
          <select
            value={selectedCategory}
            onChange={e => setSelectedCategory(e.target.value)}
            className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#7C3AED]"
          >
            <option value="all">All Categories</option>
            <option value="casual">Casual</option>
            <option value="formal">Formal</option>
            <option value="party-wear">Party Wear</option>
            <option value="traditional">Traditional</option>
            <option value="seasonal">Seasonal</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Product</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Category</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Price</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Stock</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Status</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredProducts.map(product => (
                <tr key={product.id}  
  //               onClick={() =>
  //   setSelectedProduct(product)
  // } 

  onClick={() => {
  setSelectedProduct(product);

  const firstColor =
    product.colors?.[0];

  setSelectedColor(firstColor);

  setSelectedImage(
    firstColor?.images?.[0] ||
    product.images?.[0] ||
    ""
  );
}}
  className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <img
                        src={product.images[0]}
                        alt={product.title}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div>
                        <p className="font-semibold line-clamp-1">{product.title}</p>
                        <p className="text-sm text-gray-500 capitalize">{product.gender}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-sm font-medium capitalize">
                      {product.category.replace('-', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-semibold">₹{product.price}</p>
                    {product.originalPrice && (
                      <p className="text-sm text-gray-400 line-through">₹{product.originalPrice}</p>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {product.stock < 20 && (
                        <AlertCircle className="w-4 h-4 text-orange-500" />
                      )}
                      <span className={product.stock < 20 ? 'text-orange-600 font-semibold' : 'text-gray-900'}>
                        {product.stock}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      product.stock > 0
                        ? 'bg-green-50 text-green-700'
                        : 'bg-red-50 text-red-700'
                    }`}>
                      {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {/* <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="View">
                        <Eye className="w-4 h-4 text-gray-600" />
                      </button> */}
                      <button className="p-2 hover:bg-blue-50 rounded-lg transition-colors" title="Edit">
                        <Edit className="w-4 h-4 text-blue-600" />
                      </button>
                      <button
  onClick={(e) => {
    e.stopPropagation();

    handleDeleteProduct(product.id);
  }}
  className="p-2 hover:bg-red-50 rounded-lg"
>
  <Trash2 className="w-4 h-4 text-red-600" />
</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
