import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

/**
 * ✅ PRE-BUILT: NoteCard Component
 *
 * Displays a single note with delete functionality.
 * DO NOT MODIFY - This component is 100% complete.
 *
 * Props:
 * - note: { id, text, createdAt } - Note object to display
 * - onDelete: (id) => void - Callback when delete button pressed
 *
 * Features:
 * - Shows note text with proper formatting
 * - Displays creation date/time
 * - Professional touch target (48px delete button)
 * - Accessible delete action
 */

export default function NoteCard({ note, onDelete }) {
  // Format timestamp to readable date
  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <View style={styles.card}>
      <View style={styles.contentContainer}>
        <Text style={styles.noteText}>{note.text}</Text>
        <Text style={styles.timestamp}>{formatDate(note.createdAt)}</Text>
      </View>

      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => onDelete(note.id)}
        activeOpacity={0.7}
        accessibilityLabel="Delete note"
        accessibilityRole="button"
      >
        <Text style={styles.deleteButtonText}>✕</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  contentContainer: {
    flex: 1,
    marginRight: 12,
  },
  noteText: {
    fontSize: 16,
    color: '#333',
    lineHeight: 22,
    marginBottom: 4,
  },
  timestamp: {
    fontSize: 12,
    color: '#999',
  },
  deleteButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#ff3b30',
    justifyContent: 'center',
    alignItems: 'center',
    // Professional touch target size (44-48px minimum)
  },
  deleteButtonText: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: '600',
  },
});
