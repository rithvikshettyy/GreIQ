import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Image, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const ProfileScreen = () => {
  const [isDarkMode, setIsDarkMode] = React.useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);
  const [isEditMode, setIsEditMode] = React.useState(false);
  const [user, setUser] = React.useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    initials: 'JD',
  });

  const handleEditProfile = () => {
    setIsEditMode(!isEditMode);
  };

  const handleLogout = () => {
    // Placeholder for logout logic
    console.log('Logout pressed');
  };

  const resetProgress = () => {
    // Placeholder for reset progress logic
    console.log('Reset progress pressed');
  };

  const handleStudyReminders = () => {
    // Placeholder for study reminders logic
    console.log('Study reminders pressed');
  };

  return (
    <ScrollView style={styles.container}>
      {/* Profile Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.avatarContainer} onPress={handleEditProfile}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{user.initials}</Text>
          </View>
          <View style={styles.editBadge}>
            <Ionicons name={isEditMode ? "checkmark" : "camera"} size={12} color="#000" />
          </View>
        </TouchableOpacity>
        {isEditMode ? (
          <TextInput
            style={styles.nameInput}
            value={user.name}
            onChangeText={(text) => setUser({ ...user, name: text })}
            autoFocus={true}
          />
        ) : (
          <Text style={styles.name}>{user.name}</Text>
        )}
        <Text style={styles.email}>{user.email}</Text>
      </View>

      {/* Stats Cards */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>247</Text>
          <Text style={styles.statLabel}>Words</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>12</Text>
          <Text style={styles.statLabel}>Day Streak</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>89%</Text>
          <Text style={styles.statLabel}>Accuracy</Text>
        </View>
      </View>

      {/* Settings Section */}
      <View style={styles.sectionContainer}>
        <Text style={styles.sectionHeader}>PREFERENCES</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <View style={styles.iconLabelContainer}>
              <View style={[styles.iconWrapper, styles.iconPurple]}>
                <Ionicons name="moon" size={20} color="#fff" />
              </View>
              <Text style={styles.label}>Dark Mode</Text>
            </View>
            <Switch 
              value={isDarkMode} 
              onValueChange={setIsDarkMode}
              trackColor={{ false: '#39393D', true: '#32D74B' }}
              ios_backgroundColor="#39393D"
            />
          </View>
          
          <View style={styles.separator} />
          
          <View style={styles.row}>
            <View style={styles.iconLabelContainer}>
              <View style={[styles.iconWrapper, styles.iconRed]}>
                <Ionicons name="notifications" size={20} color="#fff" />
              </View>
              <Text style={styles.label}>Notifications</Text>
            </View>
            <Switch 
              value={notificationsEnabled} 
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: '#39393D', true: '#32D74B' }}
              ios_backgroundColor="#39393D"
            />
          </View>

          <View style={styles.separator} />

          <TouchableOpacity style={styles.row} onPress={handleStudyReminders}>
            <View style={styles.iconLabelContainer}>
              <View style={[styles.iconWrapper, styles.iconOrange]}>
                <Ionicons name="time" size={20} color="#fff" />
              </View>
              <Text style={styles.label}>Study Reminders</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#636366" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Progress Section */}
      <View style={styles.sectionContainer}>
        <Text style={styles.sectionHeader}>LEARNING</Text>
        <View style={styles.card}>
          <TouchableOpacity style={styles.row} onPress={resetProgress}>
            <View style={styles.iconLabelContainer}>
              <View style={[styles.iconWrapper, styles.iconGreen]}>
                <Ionicons name="refresh" size={20} color="#fff" />
              </View>
              <Text style={styles.label}>Reset Progress</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#636366" />
          </TouchableOpacity>

          <View style={styles.separator} />

          <TouchableOpacity style={styles.row}>
            <View style={styles.iconLabelContainer}>
              <View style={[styles.iconWrapper, styles.iconBlue]}>
                <Ionicons name="cloud-download" size={20} color="#fff" />
              </View>
              <Text style={styles.label}>Export Data</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#636366" />
          </TouchableOpacity>
        </View>
      </View>

      {/* About Section */}
      <View style={styles.sectionContainer}>
        <Text style={styles.sectionHeader}>SUPPORT</Text>
        <View style={styles.card}>
          <TouchableOpacity style={styles.row}>
            <View style={styles.iconLabelContainer}>
              <View style={[styles.iconWrapper, styles.iconBlue]}>
                <Ionicons name="help-circle" size={20} color="#fff" />
              </View>
              <Text style={styles.label}>Help & Support</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#636366" />
          </TouchableOpacity>

          <View style={styles.separator} />

          <TouchableOpacity style={styles.row}>
            <View style={styles.iconLabelContainer}>
              <View style={[styles.iconWrapper, styles.iconPink]}>
                <Ionicons name="star" size={20} color="#fff" />
              </View>
              <Text style={styles.label}>Rate Us</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#636366" />
          </TouchableOpacity>
          
          <View style={styles.separator} />
          
          <View style={styles.row}>
            <View style={styles.iconLabelContainer}>
              <View style={[styles.iconWrapper, styles.iconGray]}>
                <Ionicons name="information-circle" size={20} color="#8E8E93" />
              </View>
              <Text style={styles.label}>Version</Text>
            </View>
            <Text style={styles.value}>1.0.0</Text>
          </View>
        </View>
      </View>

      {/* Logout Button */}
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutButtonText}>Sign Out</Text>
      </TouchableOpacity>

      <View style={styles.bottomSpacer} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 32,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#1C1C1E',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 0.5,
    borderColor: '#3A3A3C',
  },
  avatarText: {
    fontSize: 48,
    fontWeight: '600',
    color: '#007AFF',
    letterSpacing: -1,
  },
  editBadge: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#000',
  },
  name: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 2,
    letterSpacing: -0.5,
  },
  email: {
    fontSize: 15,
    color: '#8E8E93',
    fontWeight: '400',
  },
  nameInput: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 2,
    letterSpacing: -0.5,
    textAlign: 'center',
    borderBottomWidth: 1,
    borderColor: '#fff',
    paddingBottom: 5,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 8,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#1C1C1E',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 26,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 2,
    letterSpacing: -0.5,
  },
  statLabel: {
    fontSize: 13,
    color: '#8E8E93',
    fontWeight: '500',
  },
  sectionContainer: {
    marginTop: 32,
  },
  sectionHeader: {
    fontSize: 13,
    fontWeight: '600',
    color: '#8E8E93',
    marginLeft: 32,
    marginBottom: 8,
    letterSpacing: 0.3,
  },
  card: {
    backgroundColor: '#1C1C1E',
    marginHorizontal: 16,
    borderRadius: 10,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    minHeight: 56,
  },
  iconLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconWrapper: {
    width: 32,
    height: 32,
    borderRadius: 7,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  iconPurple: {
    backgroundColor: '#5E5CE6',
  },
  iconRed: {
    backgroundColor: '#FF453A',
  },
  iconOrange: {
    backgroundColor: '#FF9F0A',
  },
  iconGreen: {
    backgroundColor: '#32D74B',
  },
  iconBlue: {
    backgroundColor: '#0A84FF',
  },
  iconPink: {
    backgroundColor: '#FF375F',
  },
  iconGray: {
    backgroundColor: '#2C2C2E',
  },
  label: {
    fontSize: 17,
    color: '#fff',
    fontWeight: '400',
  },
  value: {
    fontSize: 17,
    color: '#8E8E93',
    fontWeight: '400',
  },
  separator: {
    height: 0.5,
    backgroundColor: '#38383A',
    marginLeft: 60,
  },
  logoutButton: {
    marginHorizontal: 16,
    marginTop: 32,
    backgroundColor: '#1C1C1E',
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
  },
  logoutButtonText: {
    fontSize: 17,
    color: '#ff3b30',
  },
  profilePictureSection: {
    alignItems: 'center',
    marginTop: 20,
  },
  profilePicture: {
    width: 150,
    height: 150,
    borderRadius: 75,
  },
  changePhotoButton: {
    marginTop: 10,
    color: '#007aff',
    fontSize: 16,
  },
});

export default ProfileScreen;