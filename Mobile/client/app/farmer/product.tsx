import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
//import AddEditProductModal from "./add-product";

const Product = () => {
  const [activeFilter, setActiveFilter] = useState("All"); // current filter
  const [showModal, setShowModal] = useState(false); // modal visibility

  // filter options
  const filters = ["All", "Fruits", "Egg & Poultry", "Vegetables", "Rice"];

  // sample products
  const products = [
    {
      name: "Organic Fresh Tomatoes",
      price: "₱60.00",
      stock: "20 kg In Stock",
      //img: require("../assets/images/tomotoe-images.jpg"),
    },
    {
      name: "Organic Fresh Eggplant",
      price: "₱70.00",
      stock: "20 kg In Stock",
      //img: require("../assets/images/eggplant-images.jpg"),
    },
    {
      name: "Organic Fresh Okra",
      price: "₱70.00",
      stock: "20 kg In Stock",
      //img: require("../assets/images/eggplant-images.jpg"),
    },
  ];

  return (
    // SafeAreaView para safe sa notch at status bar
    <SafeAreaView className="flex-1 bg-green-800">
      {/* Header section */}
      <View className="bg-green-800 px-6 pt-6 pb-6">
        <View className="flex-row justify-between items-center">
          {/* Title */}
          <View>
            <Text className="text-white text-[25px] font-bold">
              Product Listing
            </Text>
            <Text className="text-white text-[15px]">12 Product listed</Text>
          </View>

          {/* Add button para mag open ng modal */}
          <TouchableOpacity onPress={() => setShowModal(true)}>
            <Ionicons name="add-circle" size={35} color="#fff" />
          </TouchableOpacity>

          {/* Add/Edit modal */}
          {/* <AddEditProductModal
            visible={showModal}
            onClose={() => setShowModal(false)}
          />
          */}
        </View>
      </View>

      {/* White container */}
      <View className="flex-1 bg-gray-100 rounded-t-[35px] px-6 pt-6">
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Filter buttons */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="mb-4"
          >
            {filters.map((item, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => setActiveFilter(item)}
                className={`px-4 py-2 rounded-full mr-2 ${
                  activeFilter === item ? "bg-green-700" : "bg-gray-200"
                }`}
              >
                <Text
                  className={`text-xs ${
                    activeFilter === item ? "text-white" : "text-gray-600"
                  }`}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Search bar */}
          <View className="bg-white rounded-full px-4 py-3 flex-row items-center mb-4 border border-green-700">
            <TextInput
              placeholder="Search produce..."
              className="flex-1 text-gray-700"
            />
            <Ionicons name="search" size={18} color="#15803d" />
          </View>

          {/* Product cards */}
          {products.map((item, index) => (
            <View
              key={index}
              className="bg-white rounded-2xl p-4 mb-4 flex-row items-center"
            >
              {/* Product image */}
              <Image
                //source={item.img}
                className="w-20 h-20 rounded-xl"
                resizeMode="cover"
              />

              {/* Product details */}
              <View className="flex-1 ml-4">
                <Text className="text-xs text-gray-400">VEGETABLES</Text>

                <Text className="font-semibold text-gray-800 mt-1">
                  {item.name}
                </Text>

                <Text className="font-bold text-gray-800 mt-1">
                  {item.price}
                </Text>

                {/* Stock badge */}
                <View className="bg-green-100 self-start px-2 py-1 rounded-full mt-1">
                  <Text className="text-green-700 text-xs">{item.stock}</Text>
                </View>
              </View>

              {/* Action buttons */}
              <View className="justify-between items-center h-20">
                {/* Edit button */}
                <TouchableOpacity className="bg-blue-100 p-2 rounded-lg mb-2">
                  <MaterialIcons name="edit" size={18} color="#2563eb" />
                </TouchableOpacity>

                {/* Delete button */}
                <TouchableOpacity className="bg-red-100 p-2 rounded-lg">
                  <MaterialIcons name="delete" size={18} color="#dc2626" />
                </TouchableOpacity>
              </View>
            </View>
          ))}

          <View className="h-24" />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default Product;
