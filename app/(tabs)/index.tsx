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
          <Text>
            Modal content Lorem ipsum dolor, sit amet consectetur adipisicing
            elit. Est delectus autem at eveniet. Deserunt animi accusantium
            maiores esse, sed eos quia repellat dolore fugiat delectus at a, et
            quibusdam hic!
          </Text>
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
