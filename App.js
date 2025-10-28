import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.card}>
          {/* Profile Image */}
          <View style={styles.imageContainer}>
            <View style={styles.imagePlaceholder}>
              <Text style={styles.placeholderText}>👤</Text>
            </View>
          </View>

          {/* Name and Title */}
          <View style={styles.headerSection}>
            <Text style={styles.fullName}>Жандос Абдыгалиев</Text>
            <Text style={styles.title}>МиС 22н</Text>
          </View>

          {/* Contact Information */}
          <View style={styles.contactSection}>
            <View style={styles.contactItem}>
              <View style={styles.iconBox}>
                <Text style={styles.icon}>📱</Text>
              </View>
              <Text style={styles.contactText}>+7 (707) *******</Text>
            </View>

            <View style={styles.contactItem}>
              <View style={styles.iconBox}>
                <Text style={styles.icon}>💬</Text>
              </View>
              <Text style={styles.contactText}>@*********</Text>
            </View>

            <View style={styles.contactItem}>
              <View style={styles.iconBox}>
                <Text style={styles.icon}>✉️</Text>
              </View>
              <Text style={styles.contactText}>************</Text>
            </View>
          </View>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Additional Information */}
          <View style={styles.infoSection}>
            <Text style={styles.sectionTitle}>О себе</Text>

            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>🎯 Хобби:</Text>
              <Text style={styles.infoText}>
                Программирование, чтение технической литературы, баскетбол
              </Text>
            </View>

            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>💡 Увлечения:</Text>
              <Text style={styles.infoText}>
                Глубокое обучение, искусственный интеллек
              </Text>
            </View>

            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>💭 Любимая цитата:</Text>
              <Text style={styles.quoteText}>
                "Код - это поэзия в движении. Каждая строка - это возможность создать что-то удивительное."
              </Text>
            </View>

            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>🎓 Направление:</Text>
              <Text style={styles.infoText}>
                Мобильная разработка (React Native)
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  card: {
    width: '90%',
    maxWidth: 400,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 30,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 15,
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  imagePlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#0f3460',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: '#16213e',
  },
  placeholderText: {
    fontSize: 60,
    color: '#ffffff',
  },
  headerSection: {
    alignItems: 'center',
    marginBottom: 25,
  },
  fullName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#16213e',
    marginBottom: 5,
  },
  title: {
    fontSize: 18,
    color: '#0f3460',
    fontWeight: '600',
  },
  contactSection: {
    marginBottom: 20,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    paddingVertical: 8,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  icon: {
    fontSize: 20,
  },
  contactText: {
    fontSize: 16,
    color: '#16213e',
    flex: 1,
  },
  divider: {
    height: 2,
    backgroundColor: '#e8e8e8',
    marginVertical: 20,
  },
  infoSection: {
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#16213e',
    marginBottom: 15,
  },
  infoItem: {
    marginBottom: 15,
  },
  infoLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f3460',
    marginBottom: 5,
  },
  infoText: {
    fontSize: 15,
    color: '#555555',
    lineHeight: 22,
  },
  quoteText: {
    fontSize: 15,
    color: '#555555',
    fontStyle: 'italic',
    lineHeight: 22,
    paddingLeft: 10,
    borderLeftWidth: 3,
    borderLeftColor: '#0f3460',
  },
});
