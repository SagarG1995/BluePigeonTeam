import { View, Text, StyleSheet, TextInput } from 'react-native'
import React from 'react'
import { COLORS, FONT, FONTS_SIZE } from '../constant'

const CustomTextInput = (props) => {
    return (
        <View style={styles.container}>
            <TextInput
                placeholder={props?.placeholder ?? "Please Enter Here"}
                value={props?.value ?? ""}
                onChangeText={props.onChangeText}
                placeholderTextColor={COLORS.gray}
                style={[styles.input, props.inputStyle]}
            />
        </View>
    )
}

export default React.memo(CustomTextInput)

const styles = StyleSheet.create({
    container: {
        borderColor: COLORS.GRAY_SHADE,
        borderWidth: 1,
        borderRadius: 8
    },
    input: {
        fontSize: FONTS_SIZE.xsmall2,
        fontFamily: FONT.Regular,
        paddingLeft: 8
    }
})