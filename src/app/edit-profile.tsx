import { router } from 'expo-router';
import { useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { Button, Chip, Field, PageHeader } from '@/components/ui';
import { cities, type CityId } from '@/data/catalog';
import { images } from '@/data/stitch';
import { useAppStore } from '@/store/AppStore';
import { colors, type } from '@/theme/tokens';

export default function EditProfile() {
  const { session, updateProfile } = useAppStore();
  const [name, setName] = useState(session?.name ?? '');
  const [phone, setPhone] = useState(session?.phone ?? '');
  const [email, setEmail] = useState(session?.email ?? '');
  const [city, setCity] = useState<CityId>(session?.city ?? 'faisalabad');

  return (
    <Screen>
      <PageHeader title="Edit Profile" onBack={() => router.back()} />
      <View style={styles.avatarWrap}>
        <Image source={{ uri: images.portrait }} style={styles.avatar} />
        <Text style={styles.meta}>Member since Dec 2025</Text>
      </View>
      <Field label="Full Name" value={name} onChangeText={setName} />
      <Field
        label="Phone Number"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
      />
      <Field
        label="Email Address"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <Text style={styles.label}>Home City</Text>
      <View style={styles.chips}>
        {cities.map((c) => (
          <Chip
            key={c.id}
            label={c.name}
            active={city === c.id}
            onPress={() => setCity(c.id)}
          />
        ))}
      </View>
      <Button
        label="Save Changes"
        onPress={() => {
          updateProfile({ name, phone, email, city });
          router.back();
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  avatarWrap: { alignItems: 'center', gap: 8 },
  avatar: { width: 80, height: 80, borderRadius: 40 },
  meta: { ...type.labelSm, color: colors.light.onVariant },
  label: { ...type.labelMd, color: colors.light.onSurface },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
});
