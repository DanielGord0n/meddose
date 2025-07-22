import React from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  Image, 
  SafeAreaView, 
  ScrollView,
  FlatList
} from 'react-native';
import { theme, globalStyles } from '../styles/theme';

interface AssessmentHistory {
  id: string;
  date: string;
  medication: string;
  dosage: string;
  assessmentData: any;
}

interface HistoryScreenProps {
  historyData?: AssessmentHistory[];
  onDosage: () => void;
  onConnect: () => void;
  onProfile: () => void;
  onHistoryItemPress?: (item: AssessmentHistory) => void;
}

export const HistoryScreen: React.FC<HistoryScreenProps> = ({ 
  historyData = [],
  onDosage, 
  onConnect, 
  onProfile,
  onHistoryItemPress
}) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const monthNames = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN",
      "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
    
    // For assessment history, we'll show a default time since exact time isn't stored
    return {
      month: monthNames[date.getMonth()],
      day: date.getDate().toString().padStart(2, '0'),
      time: "12:00 PM" // Default time for assessments
    };
  };

  const renderHistoryItem = ({ item }: { item: AssessmentHistory }) => {
    const dateInfo = formatDate(item.date);
    
    return (
      <TouchableOpacity 
        style={styles.historyItem}
        onPress={() => onHistoryItemPress?.(item)}
      >
        <View style={styles.dateContainer}>
          <Text style={styles.dateMonth}>{dateInfo.month}</Text>
          <Text style={styles.dateDay}>{dateInfo.day}</Text>
          <Text style={styles.dateTime}>{dateInfo.time}</Text>
        </View>
        
        <View style={styles.medicationInfo}>
          <Text style={styles.medicationName}>{item.medication}</Text>
          <Text style={styles.dosageText}>{item.dosage}</Text>
        </View>
        
        <View style={styles.chevronContainer}>
          <Text style={styles.chevron}>›</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onDosage}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>History</Text>
        <View style={styles.headerRight} />
      </View>

      {/* Content */}
      <View style={styles.content}>
        {historyData && historyData.length > 0 ? (
          <FlatList
            data={historyData}
            keyExtractor={(item) => item.id}
            renderItem={renderHistoryItem}
            style={styles.historyList}
            showsVerticalScrollIndicator={false}
          />
        ) : (
          <View style={styles.emptyState}>
            <Image 
              source={require('../../assets/images/history-3-1.png')} 
              style={styles.emptyIcon}
            />
            <Text style={styles.emptyTitle}>No Assessment History</Text>
            <Text style={styles.emptySubtitle}>
              Complete your first daily assessment to see your dosage history here.
            </Text>
          </View>
        )}
      </View>

      {/* Bottom Navigation */}
      <View style={styles.bottomNavigation}>
        <TouchableOpacity style={styles.navItem} onPress={onDosage}>
          <Image
            source={require('../../assets/images/stethoscope-7-1.png')}
            style={styles.navIcon}
          />
          <Text style={styles.navText}>Dosage</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.navItem, styles.navItemActive]}>
          <Image
            source={require('../../assets/images/history-3-1.png')}
            style={[styles.navIcon, styles.navIconActive]}
          />
          <Text style={[styles.navText, styles.navTextActive]}>History</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={onConnect}>
          <Image
            source={require('../../assets/images/plug-zap-2-2.png')}
            style={styles.navIcon}
          />
          <Text style={styles.navText}>Connect</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={onProfile}>
          <Image
            source={require('../../assets/images/user-round-pen-2-2.png')}
            style={styles.navIcon}
          />
          <Text style={styles.navText}>Profile</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    backgroundColor: theme.colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: theme.spacing[12],
    paddingBottom: theme.spacing[4],
    paddingHorizontal: theme.spacing[4],
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    fontSize: 24,
    color: '#ffffff',
    fontWeight: '300',
  },
  headerTitle: {
    fontSize: theme.typography.fontSize.xl,
    fontWeight: '600',
    color: '#ffffff',
  },
  headerRight: {
    width: 40,
    height: 40,
  },
  content: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  historyList: {
    padding: theme.spacing[4],
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.backgroundLight,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing[4],
    marginBottom: theme.spacing[3],
    borderWidth: 1,
    borderColor: theme.colors.border.light,
  },
  dateContainer: {
    alignItems: 'center',
    marginRight: theme.spacing[4],
    minWidth: 60,
  },
  dateMonth: {
    fontSize: theme.typography.fontSize.xs,
    fontWeight: '700',
    color: theme.colors.text.secondary,
    letterSpacing: 0.5,
  },
  dateDay: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: '700',
    color: theme.colors.text.primary,
    lineHeight: theme.typography.fontSize.lg * 1.1,
  },
  dateTime: {
    fontSize: theme.typography.fontSize.xs,
    color: theme.colors.text.secondary,
  },
  medicationInfo: {
    flex: 1,
    marginRight: theme.spacing[2],
  },
  medicationName: {
    fontSize: theme.typography.fontSize.base,
    fontWeight: '600',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[1],
  },
  dosageText: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.secondary,
  },
  chevronContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  chevron: {
    fontSize: 18,
    color: theme.colors.text.secondary,
    fontWeight: '300',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: theme.spacing[6],
  },
  emptyIcon: {
    width: 64,
    height: 64,
    tintColor: theme.colors.gray[300],
    marginBottom: theme.spacing[4],
  },
  emptyTitle: {
    fontSize: theme.typography.fontSize.xl,
    fontWeight: '600',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[2],
  },
  emptySubtitle: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.secondary,
    textAlign: 'center',
    lineHeight: theme.typography.fontSize.base * 1.5,
  },
  bottomNavigation: {
    flexDirection: 'row',
    backgroundColor: theme.colors.backgroundLight,
    paddingTop: theme.spacing[3],
    paddingBottom: theme.spacing[6],
    paddingHorizontal: theme.spacing[4],
    borderTopWidth: 1,
    borderTopColor: theme.colors.border.light,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: theme.spacing[2],
  },
  navItemActive: {
    backgroundColor: 'transparent',
  },
  navIcon: {
    width: 24,
    height: 24,
    marginBottom: theme.spacing[1],
    tintColor: theme.colors.gray[400],
  },
  navIconActive: {
    tintColor: theme.colors.primary,
  },
  navText: {
    fontSize: theme.typography.fontSize.xs,
    color: theme.colors.gray[400],
    fontWeight: '500',
  },
  navTextActive: {
    color: theme.colors.primary,
    fontWeight: '600',
  },
});

export default HistoryScreen;
