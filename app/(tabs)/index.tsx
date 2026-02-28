import { useState } from "react";
import { Button, Modal, View, Text } from "react-native";

export default function index() {
  const [isModalVisible, setIsModalVisible] = useState(false);
  return (
    <View style={{ flex: 1, padding: 80 }}>
      <Button
        title="press"
        onPress={() => setIsModalVisible(true)}
        color="green"
      />
      <Modal
        visible={isModalVisible}
        onRequestClose={() => setIsModalVisible(false)}
        animationType="fade"
        // presentationStyle="pageSheet"
      >
        <View style={{ flex: 1, backgroundColor: "lightblue", padding: 60 }}>
          <Text>Modal conetnt</Text>
          <Button
            title="Close"
            color="green"
            onPress={() => setIsModalVisible(false)}
          />
        </View>
      </Modal>
    </View>
  );
}
