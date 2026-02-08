import React, { useContext } from 'react';
import { View, Text, StyleSheet, Dimensions, ScrollView } from 'react-native';
import { StudentContext } from '../context/StudentContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { BarChart } from 'react-native-chart-kit';

export default function StatsScreen() {
  const { students } = useContext(StudentContext);

  const total = students.length;
  const boys = students.filter(s => s.sexe === 'M').length;
  const girls = students.filter(s => s.sexe === 'F').length;

  const screenWidth = Dimensions.get("window").width - 40; 

  const data = {
    labels: ['Garçons', 'Filles'],
    datasets: [
      {
        data: [boys, girls],
      }
    ]
  };

  const chartConfig = {
    backgroundGradientFrom: "#7B61FF",
    backgroundGradientTo: "#fff",
    decimalPlaces: 0,
    color: (opacity = 1, index) => index === 0 ? `rgba(66, 135, 245, ${opacity})` : `rgba(255, 105, 180, ${opacity})`,
    labelColor: () => '#333',
    barPercentage: 0.6,
    useShadowColorFromDataset: false,
  };

  return (
    <ScrollView style={styles.container}>
      <Header title="Statistiques" />

      <View style={styles.statsContainer}>
        <Text style={styles.statText}>Total étudiants : {total}</Text>
        <Text style={styles.statText}>Garçons : {boys}</Text>
        <Text style={styles.statText}>Filles : {girls}</Text>
      </View>

      {total > 0 && (
        <View style={{ alignItems: 'center', marginBottom: 20 }}>
          <BarChart
            data={data}
            width={screenWidth}
            height={250}
            yAxisLabel=""
            chartConfig={chartConfig}
            verticalLabelRotation={0}
            fromZero
            showValuesOnTopOfBars
          />
        </View>
      )}

      <Footer />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  statsContainer: { justifyContent: 'center', alignItems: 'center', marginVertical: 20 },
  statText: { fontSize: 18, marginVertical: 8, color: '#5B3CC4', fontWeight: 'bold' },
});
