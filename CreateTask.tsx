import React from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';
import { useTrackedState, useDispatch } from './store';

export default function CreateTask() {
  const state = useTrackedState();
  const dispatch = useDispatch();

  return (
    <View style={styles.inputRow}>
      <TextInput
        style={styles.input}
        value={state.input}
        onChangeText={text => dispatch({ type: 'SET_INPUT', text })}
        placeholder="Add task"
      />
      <Button title="Add" onPress={() => dispatch({ type: 'ADD_TASK' })} />
    </View>
  );
}

const styles = StyleSheet.create({
  inputRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
    padding: 8,
    marginRight: 8,
  },
});
