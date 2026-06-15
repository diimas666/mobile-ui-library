import React from 'react';
import { View, Text, StyleProp, ViewStyle } from 'react-native';
import { styles } from './Stepper.styles';

export interface StepperStep {
  id: string;
  label: string;
}

export interface StepperProps {
  steps: StepperStep[];
  currentStep: number;
  style?: StyleProp<ViewStyle>;
}

export const Stepper: React.FC<StepperProps> = ({ steps, currentStep, style }) => (
  <View style={[styles.container, style]}>
    {steps.map((step, index) => {
      const isActive = index === currentStep;
      const isCompleted = index < currentStep;
      return (
        <React.Fragment key={step.id}>
          <View style={styles.step}>
            <View style={[styles.circle, isActive && styles.circleActive, isCompleted && styles.circleCompleted]}>
              <Text style={[styles.circleText, (isActive || isCompleted) && styles.circleTextActive]}>
                {isCompleted ? '✓' : index + 1}
              </Text>
            </View>
            <Text style={[styles.label, isActive && styles.labelActive]} numberOfLines={1}>
              {step.label}
            </Text>
          </View>
          {index < steps.length - 1 && (
            <View style={[styles.line, isCompleted && styles.lineCompleted]} />
          )}
        </React.Fragment>
      );
    })}
  </View>
);
