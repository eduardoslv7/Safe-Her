import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MapView, { Marker, Circle, PROVIDER_GOOGLE } from 'react-native-maps';
import { colors, spacing, borderRadius, fontSize, fontWeight } from '../../styles/colors';
import { LocationService } from '../../services/location.service';

interface SafeArea {
  id: string;
  name: string;
  type: 'safe' | 'danger';
  latitude: number;
  longitude: number;
  description: string;
  radius: number;
}

export const MapScreen = () => {
  const [region, setRegion] = useState({
    latitude: -23.5505,
    longitude: -46.6333,
    latitudeDelta: 0.05,
    longitudeDelta: 0.05,
  });

  const [safeAreas, setSafeAreas] = useState<SafeArea[]>([
    {
      id: '1',
      name: 'Praça da República',
      type: 'safe',
      latitude: -23.5431,
      longitude: -46.6425,
      description: 'Área bem iluminada e com policiamento',
      radius: 500,
    },
    {
      id: '2',
      name: 'Parque Ibirapuera',
      type: 'safe',
      latitude: -23.5875,
      longitude: -46.6575,
      description: 'Local público com câmeras de segurança',
      radius: 800,
    },
    {
      id: '3',
      name: 'Zona de Risco',
      type: 'danger',
      latitude: -23.5505,
      longitude: -46.6450,
      description: 'Área com histórico de ocorrências',
      radius: 400,
    },
  ]);

  const [selectedArea, setSelectedArea] = useState<SafeArea | null>(null);
  const [showLegend, setShowLegend] = useState(true);

  useEffect(() => {
    getCurrentLocation();
  }, []);

  const getCurrentLocation = async () => {
    try {
      const location = await LocationService.getCurrentLocation();
      if (location) {
        setRegion({
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        });
      }
    } catch (error) {
      console.log('Erro ao obter localização:', error);
    }
  };

  const handleMarkerPress = (area: SafeArea) => {
    setSelectedArea(area);
  };

  const handleReportArea = () => {
    Alert.alert(
      'Reportar Área',
      'Escolha o tipo de relato:',
      [
        {
          text: 'Área Segura',
          onPress: () => reportArea('safe'),
        },
        {
          text: 'Área Perigosa',
          onPress: () => reportArea('danger'),
          style: 'destructive',
        },
        {
          text: 'Cancelar',
          style: 'cancel',
        },
      ]
    );
  };

  const reportArea = (type: 'safe' | 'danger') => {
    Alert.alert(
      'Obrigada!',
      `Sua contribuição sobre ${type === 'safe' ? 'área segura' : 'área perigosa'} foi registrada e será analisada.`
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Mapa de Segurança</Text>
            <Text style={styles.subtitle}>Áreas seguras e perigosas</Text>
          </View>
          <TouchableOpacity
            style={styles.myLocationButton}
            onPress={getCurrentLocation}
          >
            <Text style={styles.myLocationIcon}>📍</Text>
          </TouchableOpacity>
        </View>

        {/* Map */}
        <View style={styles.mapContainer}>
          <MapView
            provider={PROVIDER_GOOGLE}
            style={styles.map}
            region={region}
            onRegionChangeComplete={setRegion}
            showsUserLocation
            showsMyLocationButton={false}
          >
            {safeAreas.map((area) => (
              <React.Fragment key={area.id}>
                <Circle
                  center={{
                    latitude: area.latitude,
                    longitude: area.longitude,
                  }}
                  radius={area.radius}
                  fillColor={
                    area.type === 'safe'
                      ? 'rgba(16, 185, 129, 0.2)'
                      : 'rgba(239, 68, 68, 0.2)'
                  }
                  strokeColor={
                    area.type === 'safe'
                      ? colors.green[500]
                      : colors.red[500]
                  }
                  strokeWidth={2}
                />
                <Marker
                  coordinate={{
                    latitude: area.latitude,
                    longitude: area.longitude,
                  }}
                  onPress={() => handleMarkerPress(area)}
                  pinColor={area.type === 'safe' ? colors.green[500] : colors.red[500]}
                />
              </React.Fragment>
            ))}
          </MapView>

          {/* Legend */}
          {showLegend && (
            <View style={styles.legend}>
              <TouchableOpacity
                style={styles.legendClose}
                onPress={() => setShowLegend(false)}
              >
                <Text>✕</Text>
              </TouchableOpacity>
              <Text style={styles.legendTitle}>Legenda</Text>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: colors.green[500] }]} />
                <Text style={styles.legendText}>Área Segura</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: colors.red[500] }]} />
                <Text style={styles.legendText}>Área Perigosa</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: colors.blue[500] }]} />
                <Text style={styles.legendText}>Sua Localização</Text>
              </View>
            </View>
          )}

          {!showLegend && (
            <TouchableOpacity
              style={styles.showLegendButton}
              onPress={() => setShowLegend(true)}
            >
              <Text style={styles.showLegendText}>ℹ️</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Selected Area Info */}
        {selectedArea && (
          <View
            style={[
              styles.areaInfo,
              selectedArea.type === 'danger' && styles.areaInfoDanger,
            ]}
          >
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setSelectedArea(null)}
            >
              <Text style={styles.closeButtonText}>✕</Text>
            </TouchableOpacity>
            <Text style={styles.areaInfoIcon}>
              {selectedArea.type === 'safe' ? '✅' : '⚠️'}
            </Text>
            <Text style={styles.areaInfoName}>{selectedArea.name}</Text>
            <Text style={styles.areaInfoDescription}>
              {selectedArea.description}
            </Text>
            <View style={styles.areaInfoStats}>
              <Text style={styles.areaInfoStat}>
                📏 Raio: {selectedArea.radius}m
              </Text>
            </View>
          </View>
        )}

        {/* Bottom Actions */}
        <View style={styles.bottomActions}>
          <TouchableOpacity
            style={styles.reportButton}
            onPress={handleReportArea}
          >
            <Text style={styles.reportButtonText}>📝 Reportar Área</Text>
          </TouchableOpacity>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>
                {safeAreas.filter((a) => a.type === 'safe').length}
              </Text>
              <Text style={styles.statLabel}>Áreas Seguras</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>
                {safeAreas.filter((a) => a.type === 'danger').length}
              </Text>
              <Text style={styles.statLabel}>Áreas de Risco</Text>
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.pink[50],
  },
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[200],
  },
  title: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
    color: colors.gray[900],
  },
  subtitle: {
    fontSize: fontSize.sm,
    color: colors.gray[600],
  },
  myLocationButton: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.md,
    backgroundColor: colors.pink[500],
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  myLocationIcon: {
    fontSize: 20,
  },
  mapContainer: {
    flex: 1,
    position: 'relative',
  },
  map: {
    flex: 1,
  },
  legend: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
    minWidth: 150,
  },
  legendClose: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  legendTitle: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.bold,
    color: colors.gray[900],
    marginBottom: spacing.sm,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: spacing.sm,
  },
  legendText: {
    fontSize: fontSize.sm,
    color: colors.gray[700],
  },
  showLegendButton: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
    width: 40,
    height: 40,
    borderRadius: borderRadius.md,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  showLegendText: {
    fontSize: 20,
  },
  areaInfo: {
    backgroundColor: colors.white,
    margin: spacing.md,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
    borderLeftWidth: 4,
    borderLeftColor: colors.green[500],
  },
  areaInfoDanger: {
    borderLeftColor: colors.red[500],
  },
  closeButton: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.gray[100],
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: fontSize.base,
    color: colors.gray[600],
  },
  areaInfoIcon: {
    fontSize: 32,
    marginBottom: spacing.sm,
  },
  areaInfoName: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
    color: colors.gray[900],
    marginBottom: spacing.xs,
  },
  areaInfoDescription: {
    fontSize: fontSize.sm,
    color: colors.gray[600],
    lineHeight: 20,
    marginBottom: spacing.md,
  },
  areaInfoStats: {
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.gray[200],
  },
  areaInfoStat: {
    fontSize: fontSize.sm,
    color: colors.gray[700],
    fontWeight: fontWeight.medium,
  },
  bottomActions: {
    padding: spacing.lg,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.gray[200],
  },
  reportButton: {
    backgroundColor: colors.pink[500],
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    shadowColor: colors.pink[500],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  reportButtonText: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.bold,
    color: colors.white,
    textAlign: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  statBox: {
    flex: 1,
    backgroundColor: colors.gray[50],
    borderRadius: borderRadius.md,
    padding: spacing.md,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: fontSize['2xl'],
    fontWeight: fontWeight.bold,
    color: colors.pink[600],
    marginBottom: spacing.xs,
  },
  statLabel: {
    fontSize: fontSize.xs,
    color: colors.gray[600],
    textAlign: 'center',
  },
});
