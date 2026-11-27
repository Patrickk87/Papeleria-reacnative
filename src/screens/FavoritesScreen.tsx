import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { useSavedStore } from '../stores/savedStore';
import { COLORS, SPACING, TYPOGRAPHY } from '../theme';

export default function FavoritesScreen(): React.JSX.Element {
  const savedItems = useSavedStore((state) => state.savedItems);
  const removeItem = useSavedStore((state) => state.removeItem);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Mis favoritos</Text>

        <Text style={styles.subtitle}>
          {`${savedItems.length} productos guardados`}
        </Text>
      </View>

      <FlatList
        data={savedItems}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>
              Todavía no tienes favoritos
            </Text>

            <Text style={styles.emptyDescription}>
              Explora el catálogo y guarda los productos que más te gusten.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image
              source={{ uri: item.imageUrl }}
              style={styles.image}
              resizeMode="cover"
            />

            <View style={styles.info}>
              <Text style={styles.category}>{item.category}</Text>

              <Text style={styles.name}>{item.name}</Text>

              <Text style={styles.description}>
                {item.description}
              </Text>

              <Text style={styles.price}>
                {`$ ${item.price.toLocaleString('es-CO')}`}
              </Text>

              <Pressable
                onPress={() => removeItem(item.id)}
                style={styles.removeButton}
              >
                <Text style={styles.removeButtonText}>
                  Quitar de favoritos
                </Text>
              </Pressable>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingHorizontal: SPACING.xl,
    paddingTop: SPACING.xxl,
    paddingBottom: SPACING.lg,
  },
  title: {
    color: COLORS.text,
    fontSize: TYPOGRAPHY.title,
    fontWeight: '800',
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.body,
    marginTop: SPACING.xs,
  },
  list: {
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.xxl,
    flexGrow: 1,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
    marginBottom: SPACING.lg,
  },
  image: {
    width: 105,
    height: 175,
  },
  info: {
    flex: 1,
    padding: SPACING.md,
    justifyContent: 'center',
  },
  category: {
    color: COLORS.primary,
    fontSize: TYPOGRAPHY.small,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  name: {
    color: COLORS.text,
    fontSize: TYPOGRAPHY.productName,
    fontWeight: '700',
    marginTop: SPACING.xs,
  },
  description: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.caption,
    marginTop: SPACING.xs,
  },
  price: {
    color: COLORS.primary,
    fontSize: 15,
    fontWeight: '800',
    marginTop: SPACING.sm,
  },
  removeButton: {
    marginTop: SPACING.sm,
    alignSelf: 'flex-start',
  },
  removeButtonText: {
    color: COLORS.danger,
    fontSize: TYPOGRAPHY.caption,
    fontWeight: '700',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xxl,
  },
  emptyTitle: {
    color: COLORS.text,
    fontSize: TYPOGRAPHY.productName,
    fontWeight: '700',
    textAlign: 'center',
  },
  emptyDescription: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.body,
    textAlign: 'center',
    marginTop: SPACING.sm,
    lineHeight: 21,
  },
});
