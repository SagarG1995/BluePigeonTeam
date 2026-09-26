//import liraries
import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  Alert,
  ScrollView,
  RefreshControl,
} from 'react-native';
import { isEmpty } from 'lodash';
import { Header } from '../../components/Header';
import { CommonActions, useNavigation } from '@react-navigation/native';
import Contacts from 'react-native-contacts';

import { COLORS, METRICS, wp } from '../../constant';
import { microphone } from '../../assets/icons';
import UserCardMsg from '../../components/UserCardMsg';
import FloatingBtn from '../../components/FloatingBtn';
import { inboxData } from '../../helper/dataconstants';
import DropDown from '../../components/DropDown';
import { useDispatch, useSelector } from 'react-redux';
import { getChatUsers } from '../../Redux/Slice/AuthSlice/thunk';
import AsyncStorage from '@react-native-async-storage/async-storage';

// create a component
const Inbox = ({ navigation }) => {
  const dispatch = useDispatch();
  const { navigate } = useNavigation();
  const { userDetails, chatUsers } = useSelector(state => state.auth);

  const [isShowDropDown, setIsShowDropDown] = useState(false);

  const onPressMicroPhone = () => navigate('SelectUser');
  const onPressCard = data => navigate('ChatThread', { data: data });
  const [chats, setChats] = useState([{
    userName: "Fahime Rafiei",
    isUnread: true,
    unReadTotal: 15
  },{
    userName: "Abelson"
  }]);
  const onPressMenu = () => setIsShowDropDown(!isShowDropDown);

  const onPressItem = data => {
    if (data.title == 'Settings') {
      navigate('Setting');
    } else {
      AsyncStorage.clear();
      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [
            {
              name: 'Login',
            },
          ],
        }),
      );
      // dispatch(logout);
    }

    setIsShowDropDown(false);
  };

 
  useEffect(() => {
    // getContacts();
  }, []);

  const refreshing = () => {
    //console.log('onRefresh');
  };

  return (
    <View style={styles.container}>
      <Header
        title={"Blue Pigeon "}
        ph={METRICS.DoubleGap}
        isRight
        onPressMenu={onPressMenu}
      />
      <View style={{ flex: 1 }}>
        <FlatList
          scrollEnabled={false}
          onTouchStart={() => setIsShowDropDown(false)}
          bounces={false}
          data={chats}
          renderItem={({ item }) => {
            return (
              <UserCardMsg
                data={item}
                onPressCard={() => onPressCard(item)}
              />
            );
          }}
        />
      </View>


      <FloatingBtn icon={microphone} onPress={onPressMicroPhone} />
      <DropDown
        isVisiable={isShowDropDown}
        option={[
          { title: 'Settings', isWarn: false },
          { title: 'Logout', isWarn: false },
        ]}
        onPressItem={onPressItem}
      />
    </View>
  );
};

// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  contentContainerStyle: {
    paddingBottom: wp(35)
  }
});

//make this component available to the app
export default Inbox;
