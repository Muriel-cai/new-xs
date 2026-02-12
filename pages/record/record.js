// pages/record/record.js
const app = getApp()
// var WXAPI = require('../../config')
let chart = null;
/**历史消杀情况 */

Page({
  data: {
    purifychart: {
      lazyLoad:true
    },
    deviceBars: {
      // 将lazyLoad设为true后，就可手动初始化了
      lazyLoad:true //
     // onInit: initChart
   },
    purifyList:[
      {
        time: '01:00',
        num : 10
      },
      {
        time: '02:00',
        num : 10
      },
      {
        time: '03:00',
        num : 10
      }
    ],
    hisDay: 30
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    let that = this;
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {
  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
     // 通过 getTabBar 接口获取组件实例，并调用 setData 更新选中态
     this.getTabBar().init()
     // this.getTabBar().setData({ active: wx.getStorageSync('userType') <3 ? 2 : 1})
  },
  
  // 去往消杀列表
  toDisinfectionList() {
    wx.navigateTo({
      url: './disinfectionList/index?dataType='+ 'all'
    }) 
  },
  // 去往缺液列表
  toLackList() {
    wx.navigateTo({
      url: './lackList/index'
    }) 
  },
  // 去往离线列表
  toOffList() {
    wx.navigateTo({
      url: './offList/index'
    }) 
  },
  onPageScroll(e) {
  
  },
  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {
   
  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {
   
  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})