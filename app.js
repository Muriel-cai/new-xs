// app.js
var WXAPI = require('./config')
// 引入对应的公共文件
import { driver, managers} from './utils/tabBarUrl'
App({
  onLaunch() {
    // 展示本地存储能力
    const logs = wx.getStorageSync('logs') || []
    logs.unshift(Date.now())
    wx.setStorageSync('logs', logs)

    // 登录
    wx.login({
      success: res => {
        console.log(res.code, '登录---app.js')
        // 发送 res.code 到后台换取 openId, sessionKey, unionId
        // 根据身份 赋值不同的底部tabBar
        this.globalData.list =  driver
        // wx.switchTab({
        //   url: '/pages/index/index',
        // })
      }
    });
    /**
     * 获取导航条信息
     */
    wx.getSystemInfo({
      success: res => {
        console.log(res, '导航高度')
        //导航高度
        this.globalData.navHeight = res.statusBarHeight + 42;
        this.globalData.screenHeight = res.screenHeight
        this.globalData.platform = res.platform
        const { screenHeight, safeArea: { bottom } } = res
        if (screenHeight && bottom){
          this.globalData.safeBottom = screenHeight - bottom
        }
      }, fail(err) {
        console.log(err);
      }
    })
    // 获取用户信息
    wx.getSetting({
      success: res => {
        console.log("获取用户信息", res.authSetting['scope.userInfo'])
        this.globalData.ifauthorization = res.authSetting['scope.userInfo']
        if (res.authSetting['scope.userInfo']) {
          // 已经授权，可以直接调用 getUserInfo 获取头像昵称，不会弹框
          wx.getUserInfo({
            success: res => {
              // 可以将 res 发送给后台解码出 unionId
              console.log(res, res.userInfo)
              // 由于 getUserInfo 是网络请求，可能会在 Page.onLoad 之后才返回
              // 所以此处加入 callback 以防止这种情况
              if (this.userInfoReadyCallback) {
                this.userInfoReadyCallback(res)
              }
            }
          })
        }
      }
    })
  },
  globalData: {
    userInfo: null,
    deptId:'',
    navHeight:0,
    ifauthorization :false,
    accessToken:'',
    groupIds:[],
    state:'',
    navBarHeight:'',
    screenHeight: '',
    platform: "",
    safeBottom :'',
    role: '', // 3：司机
    list: [], // tabBar
  }
})
