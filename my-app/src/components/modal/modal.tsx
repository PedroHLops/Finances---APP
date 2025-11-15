import { ReactElement } from 'react';
import { Modal, Portal, Button, Text } from 'react-native-paper';

interface BottomDrawerProps {
    visible: boolean;
    onDismiss: () => void;
    children: ReactElement
}

export default function BottomDrawer({visible, onDismiss, children}: BottomDrawerProps) {

  return (
        <Modal
          visible={visible}
          onDismiss={onDismiss}
          contentContainerStyle={{
            backgroundColor: 'white',
            padding: 20,
            borderTopLeftRadius: 16,
            borderTopRightRadius: 16,
            position: 'absolute',
            bottom: 0,
            width: '100%',
          }}
        >
          <Text>{children}</Text>
        </Modal>
  );
}
