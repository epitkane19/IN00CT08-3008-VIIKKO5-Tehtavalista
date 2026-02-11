import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { Task } from './store';
import { useDispatch } from './store';

interface Props {
  task: Task;
}

export default function TaskDone({ task }: Props) {
  const dispatch = useDispatch();

  return (
    <Pressable onPress={() => dispatch({ type: 'TOGGLE_TASK', id: task.id })}>
      <Text style={[styles.taskText, task.done && styles.taskDone]}>
        {task.title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  taskText: {
    fontSize: 16,
    paddingVertical: 8,
  },
  taskDone: {
    textDecorationLine: 'line-through',
  },
});
