import React from 'react';
import {
  Modal as RNModal,
  View,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  StyleProp,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { Button } from '../Button';
import { styles } from './Modal.styles';

export interface ModalProps {
  visible: boolean;
  title?: string;
  children?: React.ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
  onClose?: () => void;
  showClose?: boolean;
  style?: StyleProp<ViewStyle>;
  titleStyle?: StyleProp<TextStyle>;
  contentStyle?: StyleProp<ViewStyle>;
}

export const Modal: React.FC<ModalProps> = ({
  visible,
  title,
  children,
  confirmLabel = 'ОК',
  cancelLabel = 'Отмена',
  onConfirm,
  onCancel,
  onClose,
  showClose = true,
  style,
  titleStyle,
  contentStyle,
}) => (
  <RNModal visible={visible} transparent animationType="fade" onRequestClose={onClose ?? onCancel}>
    <TouchableWithoutFeedback onPress={onClose ?? onCancel}>
      <View style={styles.overlay}>
        <TouchableWithoutFeedback>
          <View style={[styles.modal, style]}>
            {showClose && (
              <TouchableOpacity style={styles.closeButton} onPress={onClose ?? onCancel}>
                <Text style={styles.closeText}>✕</Text>
              </TouchableOpacity>
            )}
            {title && <Text style={[styles.title, titleStyle]}>{title}</Text>}
            <View style={[styles.content, contentStyle]}>{children}</View>
            {(onConfirm || onCancel) && (
              <View style={styles.actions}>
                {onCancel && <Button title={cancelLabel} variant="ghost" onPress={onCancel} />}
                {onConfirm && <Button title={confirmLabel} onPress={onConfirm} />}
              </View>
            )}
          </View>
        </TouchableWithoutFeedback>
      </View>
    </TouchableWithoutFeedback>
  </RNModal>
);
