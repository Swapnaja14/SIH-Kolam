// // UploadScreen.js
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from "react-native";
import { MaterialIcons } from "@expo/vector-icons"; // Install: expo install @expo/vector-icons

export default function UploadScreen() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity>
          <MaterialIcons name="arrow-back" size={24} color="#221810" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Upload</Text>
        <View style={{ width: 24 }} /> 
      </View>

      {/* Main */}
      <View style={styles.main}>
        <View style={styles.titleBlock}>
          <Text style={styles.title}>Upload your Kolam</Text>
          <Text style={styles.subtitle}>
            Upload a photo to generate variations and insights.
          </Text>
        </View>

        {/* Upload Box */}
        <View style={styles.uploadBox}>
          <MaterialIcons name="cloud-upload" size={48} color="#ec6d13" />
          <Text style={styles.uploadText}>Drag and drop an image here</Text>
          <Text style={styles.orText}>Or</Text>
          <TouchableOpacity style={styles.browseButton}>
            <Text style={styles.browseButtonText}>Browse Files</Text>
          </TouchableOpacity>
        </View>

        {/* Camera Button */}
        <TouchableOpacity style={styles.cameraButton}>
          <MaterialIcons name="photo-camera" size={22} color="#fff" />
          <Text style={styles.cameraButtonText}>Take a Photo</Text>
        </TouchableOpacity>
      </View>

      {/* Bottom Navigation */}
      <View style={styles.navBar}>
        <TouchableOpacity style={styles.navItemActive}>
          <MaterialIcons name="upload" size={30} color="#ec6d13" />
          <Text style={styles.navTextActive}>Upload</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <MaterialIcons name="photo-library" size={30} color="#888" />
          <Text style={styles.navText}>My Kolams</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <MaterialIcons name="groups" size={30} color="#888" />
          <Text style={styles.navText}>Community</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <MaterialIcons name="person" size={30} color="#888" />
          <Text style={styles.navText}>Profile</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f7f6" },

  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    justifyContent: "space-between",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#221810",
  },

  main: { flex: 1, paddingHorizontal: 24, paddingBottom: 16 },
  titleBlock: { alignItems: "center", marginVertical: 16 },
  title: { fontSize: 22, fontWeight: "bold", color: "#221810" },
  subtitle: { fontSize: 14, color: "#555", textAlign: "center", marginTop: 4 },

  uploadBox: {
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: "#ec6d13",
    borderRadius: 12,
    backgroundColor: "rgba(236,109,19,0.1)",
    padding: 24,
    marginBottom: 20,
  },
  uploadText: { fontWeight: "bold", color: "#221810", marginTop: 12 },
  orText: { fontSize: 12, color: "#666", marginVertical: 8 },
  browseButton: {
    backgroundColor: "#fff",
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
    elevation: 2,
  },
  browseButtonText: { fontWeight: "bold", color: "#221810" },

  cameraButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ec6d13",
    paddingVertical: 14,
    borderRadius: 8,
    shadowOpacity: 0.2,
    shadowRadius: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  cameraButtonText: {
    color: "#fff",
    fontWeight: "bold",
    marginLeft: 8,
  },

  navBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    borderTopWidth: 1,
    borderTopColor: "#ddd",
    paddingVertical: 8,
    backgroundColor: "#f8f7f6",
  },
  navItem: { alignItems: "center" },
  navItemActive: { alignItems: "center" },
  navText: { fontSize: 12, color: "#888", marginTop: 4 },
  navTextActive: { fontSize: 12, fontWeight: "bold", color: "#ec6d13", marginTop: 4 },
});


// import React, { useState } from 'react';
// import { 
//   View, Text, Image, TouchableOpacity, StyleSheet, ActivityIndicator 
// } from 'react-native';
// import * as ImagePicker from 'expo-image-picker';
// import { Camera, CheckCircle, X } from 'lucide-react-native'; // Use RN version

// export default function UploadScreen() {
//   const [imageUri, setImageUri] = useState<string | null>(null);
//   const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'success'>('idle');
//   const [uploadProgress, setUploadProgress] = useState(0);

//   const pickImage = async () => {
//     const result = await ImagePicker.launchImageLibraryAsync({
//       mediaTypes: ImagePicker.MediaTypeOptions.Images,
//       quality: 1,
//     });

//     if (!result.canceled) {
//       setImageUri(result.assets[0].uri);
//       simulateUpload();
//     }
//   };

//   const takePhoto = async () => {
//     const result = await ImagePicker.launchCameraAsync({
//       mediaTypes: ImagePicker.MediaTypeOptions.Images,
//       quality: 1,
//     });

//     if (!result.canceled) {
//       setImageUri(result.assets[0].uri);
//       simulateUpload();
//     }
//   };

//   const simulateUpload = () => {
//     setUploadStatus('uploading');
//     setUploadProgress(0);
//     const interval = setInterval(() => {
//       setUploadProgress(prev => {
//         if (prev >= 100) {
//           clearInterval(interval);
//           setUploadStatus('success');
//           return 100;
//         }
//         return prev + 10;
//       });
//     }, 200);
//   };

//   const resetUpload = () => {
//     setImageUri(null);
//     setUploadStatus('idle');
//     setUploadProgress(0);
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Share Your Beautiful Kolam</Text>
//       <Text style={styles.subtitle}>
//         Upload a photo to discover patterns and connect with the Kolam community
//       </Text>

//       <View style={styles.uploadArea}>
//         {imageUri ? (
//           <View style={styles.imageContainer}>
//             <Image source={{ uri: imageUri }} style={styles.image} />
//             <TouchableOpacity style={styles.closeButton} onPress={resetUpload}>
//               <X size={20} color="white" />
//             </TouchableOpacity>

//             {uploadStatus === 'uploading' && (
//               <View style={styles.progressContainer}>
//                 <Text>Uploading... {uploadProgress}%</Text>
//                 <View style={styles.progressBarBackground}>
//                   <View style={[styles.progressBarFill, { width: `${uploadProgress}%` }]} />
//                 </View>
//               </View>
//             )}

//             {uploadStatus === 'success' && (
//               <View style={styles.successContainer}>
//                 <CheckCircle size={20} color="green" />
//                 <Text style={{ color: 'green', marginLeft: 5 }}>Upload successful!</Text>
//               </View>
//             )}
//           </View>
//         ) : (
//           <View style={styles.buttonsContainer}>
//             <TouchableOpacity style={styles.button} onPress={pickImage}>
//               <Text style={styles.buttonText}>Select from Gallery</Text>
//             </TouchableOpacity>
//             <TouchableOpacity style={[styles.button, styles.cameraButton]} onPress={takePhoto}>
//               <Camera size={20} color="white" />
//               <Text style={[styles.buttonText, { color: 'white', marginLeft: 5 }]}>Take Photo</Text>
//             </TouchableOpacity>
//           </View>
//         )}
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 20, backgroundColor: '#FFF7ED' },
//   title: { fontSize: 24, fontWeight: 'bold', color: '#333', textAlign: 'center', marginTop: 20 },
//   subtitle: { fontSize: 14, color: '#555', textAlign: 'center', marginVertical: 10 },
//   uploadArea: { marginTop: 20, alignItems: 'center' },
//   imageContainer: { width: '100%', position: 'relative', alignItems: 'center' },
//   image: { width: '100%', height: 200, borderRadius: 15 },
//   closeButton: { position: 'absolute', top: 10, right: 10, backgroundColor: 'red', borderRadius: 15, padding: 5 },
//   progressContainer: { width: '90%', marginTop: 10 },
//   progressBarBackground: { width: '100%', height: 10, backgroundColor: '#eee', borderRadius: 5, marginTop: 5 },
//   progressBarFill: { height: 10, backgroundColor: '#F97316', borderRadius: 5 },
//   successContainer: { flexDirection: 'row', alignItems: 'center', marginTop: 10 },
//   buttonsContainer: { width: '100%', alignItems: 'center' },
//   button: { backgroundColor: 'white', padding: 15, borderRadius: 10, marginVertical: 10, width: '80%', alignItems: 'center', flexDirection: 'row', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 5 },
//   cameraButton: { backgroundColor: '#F97316' },
//   buttonText: { color: '#333', fontWeight: 'bold' },
// });
