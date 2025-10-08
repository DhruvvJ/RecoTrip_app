import React, { useEffect, useRef } from 'react';
import { Animated, ImageBackground, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { styles } from '../styles/HomeStyles';

const username = "Explorer"; // Dynamic username later

const navTabs = [
  { icon: "⌂", label: "Home", active: true },
  { icon: "☕︎", label: "Stories" },
  { icon: "𐀪", label: "Profile" },
  { icon: "♡", label: "Favourites" },
  { icon: "⏣", label: "Settings" },
];

export default function HomeScreen() {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 900,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <ImageBackground
      source={require('../../assets/images/Dashbg2.png')}
      style={styles.backgroundImage}
      resizeMode="cover"
    >
      <View style={styles.safeArea}>
        <View style={styles.topBar}>
          <Text style={styles.recoTripName}>RecoTrip</Text>
        </View>
        <Animated.Text style={[styles.helloText, { opacity: fadeAnim }]}>
          Hello! {username} !
        </Animated.Text>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <TouchableOpacity style={styles.selectTripButton}>
            <Text style={styles.selectTripButtonText}>Select your next Trip</Text>
            <Text style={styles.selectTripButtonDescription}>
              Discover and plan your new adventure!
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.bookingsButton}>
            <Text style={styles.bookingsButtonText}>Bookings</Text>
          </TouchableOpacity>
          <View style={styles.descriptionWrap}>
            <Text style={styles.lovelyDescription}>
              RecoTrip helps you find amazing destinations, save your favourites, share inspiring stories, and handle bookings smoothly. Start your next journey with us!
            </Text>
          </View>
        </ScrollView>
        <View style={styles.navBar}>
          {navTabs.map((tab, idx) => (
            <TouchableOpacity key={idx} style={styles.navItem}>
              <View style={[styles.navIconWrap, tab.active && styles.activeNavIcon]}>
                <Text style={styles.navIcon}>{tab.icon}</Text>
              </View>
              <Text style={[styles.navText, tab.active && styles.activeNavText]}>{tab.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ImageBackground>
  );
}
