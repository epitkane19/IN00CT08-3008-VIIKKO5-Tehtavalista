import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Provider } from './store';
import CreateTask from './CreateTask';
import TaskDone from './TaskDone';
import { useTrackedState } from './store';

function TaskList() {
  const state = useTrackedState();

  return (
    <>
      {state.tasks.map(task => (
        <TaskDone key={task.id} task={task} />
      ))}
    </>
  );
}

export default function App() {
  return (
    <Provider>
      <View style={styles.container}>
        <Text style={styles.title}>Todo List</Text>
        <CreateTask />
        <TaskList />
      </View>
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
});
