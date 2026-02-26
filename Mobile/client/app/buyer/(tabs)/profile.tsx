import { Ionicons } from "@expo/vector-icons";
import AntDesign from "@expo/vector-icons/AntDesign";
import { useRouter } from "expo-router";
import React from "react";
import {
  Image,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const Profile = () => {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-green-700">
      {/* GREEN HEADER */}
      <View className="h-44 bg-green-700 justify-center px-6">
        <Text className="text-white text-2xl font-bold text-center">
          Profile
        </Text>

        <TouchableOpacity
          className="absolute right-8 top-16"
          //onPress={() => router.push("/messages")}
        >
          <AntDesign name="message" size={28} color="white" />
        </TouchableOpacity>
      </View>

      {/* WHITE CARD */}
      <View className="flex-1 bg-white rounded-t-[40px] items-center px-6 pt-24">
        {/* NAME */}
        <Text className="text-xl font-bold text-gray-800">Soya ✓</Text>

        {/* EMAIL */}
        <Text className="text-gray-400 text-sm mb-6">soyamy@gmail.com</Text>

        {/* OPTIONS */}
        <TouchableOpacity
          className="w-full flex-row items-center justify-between bg-gray-100 p-4 rounded-xl mb-4"
          onPress={() => router.push("/buyer/account-setting")}
        >
          <Text className="text-green-700 font-semibold">My Account</Text>
          <Ionicons name="person-outline" size={20} color="#15803d" />
        </TouchableOpacity>

        <TouchableOpacity
          className="w-full flex-row items-center justify-between bg-gray-100 p-4 rounded-xl mb-4"
          //onPress={() => router.push("/address")}
        >
          <Text className="text-green-700 font-semibold">Address</Text>
          <Ionicons name="location-outline" size={20} color="#15803d" />
        </TouchableOpacity>

        <TouchableOpacity
          className="w-full flex-row items-center justify-between bg-gray-100 p-4 rounded-xl mb-4"
          //onPress={() => router.push("/orders")}
        >
          <Text className="text-green-700 font-semibold">My Orders</Text>
          <Ionicons name="time-outline" size={20} color="#15803d" />
        </TouchableOpacity>

        {/* SAVED FARMS (fixed route) */}
        <TouchableOpacity
          className="w-full flex-row items-center justify-between bg-gray-100 p-4 rounded-xl mb-4"
          //onPress={() => router.push("/saved-farms")}
        >
          <Text className="text-green-700 font-semibold">Saved Farms</Text>
          <Ionicons name="heart-outline" size={20} color="#15803d" />
        </TouchableOpacity>

        {/* LOG OUT */}
        <TouchableOpacity
          className="w-full flex-row items-center justify-between bg-red-50 p-4 rounded-xl mt-2"
          //onPress={() => router.push("/login")}
        >
          <Text className="text-red-600 font-semibold">Log out</Text>
          <Ionicons name="log-out-outline" size={20} color="#dc2626" />
        </TouchableOpacity>
      </View>

      {/* FLOATING PROFILE IMAGE */}
      <View className="absolute top-28 self-center items-center">
        <View className="w-32 h-32 rounded-full border-4 border-white overflow-hidden bg-gray-200 shadow-lg">
          <Image
            //source={require("../assets/images/profile-pic.png")}
            className="w-full h-full"
            resizeMode="cover"
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Profile;
