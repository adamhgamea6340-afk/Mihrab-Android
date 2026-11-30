
import { Geolocation } from '@capacitor/geolocation';
import { Capacitor } from '@capacitor/core';

window.MihrabGeo = {
  Geolocation,
  isNative: Capacitor.isNativePlatform()
};
