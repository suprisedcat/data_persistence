import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import NoteCard from '../components/NoteCard';
import StorageService from '../utils/StorageService';

const showAlert = (title, message, buttons = [{ text: 'OK' }]) => {
  if (Platform.OS === 'web') {
    const result = window.confirm(`${title}\n\n${message}`);
    const okButton = buttons.find(b => b.text === 'OK' || b.style !== 'cancel');
    const cancelButton = buttons.find(b => b.style === 'cancel');
    if (result && okButton?.onPress) okButton.onPress();
    if (!result && cancelButton?.onPress) cancelButton.onPress();
  } else {
    Alert.alert(title, message, buttons);
  }
};

const NOTES_KEY = '@notes_storage';

export default function NotesScreen() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newNoteText, setNewNoteText] = useState('');

  // TODO #1: When the screen mounts, hydrate `notes` from AsyncStorage so the
  // list survives reloads. Use `StorageService.load(NOTES_KEY)` and remember to
  // toggle `loading` so the spinner only shows during the initial fetch.
  // Verify: Reload the app and any previously added notes appear before you
  // can interact with the input.
  useEffect(() => {
    // Your code here
    loadNotes()
  }, []);

  const loadNotes = async () => {
    // Your code here
    setLoading(true);
    const storedNotes = await StorageService.load(NOTES_KEY);
    if (storedNotes) {
      setNotes(storedNotes);
    }
    setLoading(false);
  };

  const addNote = () => {
    if (!newNoteText.trim()) {
      showAlert('Empty Note', 'Please enter some text');
      return;
    }

    const newNote = {
      id: Date.now().toString(),
      text: newNoteText,
      createdAt: Date.now(),
    };

    const updatedNotes = [...notes, newNote];
    setNotes(updatedNotes);

    // TODO #2: Persist `updatedNotes` to AsyncStorage so the new note survives
    // a reload. The UI is already optimistic — your job is to make storage
    // catch up. If the save fails, roll back by calling `loadNotes()`.
    // Verify: Add a note, force-quit, reopen — the note is still in the list.

    try {
      setLoading(true);
      saveNotes(updatedNotes);
    } catch (error) {
      showAlert('Error', 'Failed to save notes');
      loadNotes();
    } finally {
      setLoading(false);
    }
    setNewNoteText('');
  };

  const saveNotes = async (notesToSave) => {
    // Your code here
    setLoading(true);
    await StorageService.save(NOTES_KEY, notesToSave);
    setLoading(false);
  };

  // TODO #3: Confirm with the user, then delete the note and write the updated
  // list to storage. Use the cross-platform `showAlert` (or `Alert.alert`) with
  // Cancel / Delete buttons; on Delete, filter `notes` by id, set state, and
  // save. Roll back if the save fails.
  // Verify: Confirming the dialog removes the row and the deletion survives a
  // reload; cancelling leaves the row untouched.
  const deleteNote = async (id) => {
    const filtered = notes.filter(note => note.id !== id);
    setNotes(filtered);
    setLoading(true);
    await StorageService.save(NOTES_KEY, filtered);
    setLoading(false);
  };

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyEmoji}>📝</Text>
      <Text style={styles.emptyText}>No notes yet</Text>
      <Text style={styles.emptySubtext}>Add your first note above!</Text>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Loading notes...</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.header}>
        <Text style={styles.title}>My Notes</Text>
        <Text style={styles.subtitle}>
          {notes.length} {notes.length === 1 ? 'note' : 'notes'}
        </Text>
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Write a new note..."
          value={newNoteText}
          onChangeText={setNewNoteText}
          multiline
          maxLength={500}
        />
        <TouchableOpacity
          style={[styles.addButton, !newNoteText.trim() && styles.addButtonDisabled]}
          onPress={addNote}
          disabled={!newNoteText.trim()}
          activeOpacity={0.8}
        >
          <Text style={styles.addButtonText}>Add Note</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <NoteCard note={item} onDelete={deleteNote} />
        )}
        contentContainerStyle={notes.length === 0 ? styles.emptyList : styles.list}
        ListEmptyComponent={renderEmptyState}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#666',
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 14,
    color: '#999',
    marginTop: 4,
  },
  inputContainer: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  input: {
    backgroundColor: '#f9f9f9',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    minHeight: 80,
    textAlignVertical: 'top',
  },
  addButton: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    paddingVertical: 14,
    marginTop: 12,
    alignItems: 'center',
  },
  addButtonDisabled: {
    backgroundColor: '#ccc',
  },
  addButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  list: {
    paddingVertical: 8,
  },
  emptyList: {
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyEmoji: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
  },
});
