import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function TarefaItem({ tarefa, onRemover, onConcluir }) {
  return (
    <View style={styles.container}>
      <Text
        style={[
          styles.texto,
          {
            color: tarefa.concluida ? "green" : "black",
            textDecorationLine: tarefa.concluida ? "line-through" : "none",
          },
        ]}
      >
        {tarefa.texto}
      </Text>

      <View style={styles.botoes}>
        <TouchableOpacity onPress={() => onConcluir(tarefa.id)}>
          <Text style={styles.concluir}>✔️</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => onRemover(tarefa.id)}>
          <Text style={styles.remover}>❌</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
    marginVertical: 4,
    backgroundColor: "#f0f0f0",
    borderRadius: 8,
  },
  texto: {
    fontSize: 16,
  },
  botoes: {
    flexDirection: "row",
    gap: 10,
  },
  concluir: {
    fontSize: 18,
  },
  remover: {
    fontSize: 18,
  },
});
