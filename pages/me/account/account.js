// pages/me/account/account.js
const app = getApp()
var WXAPI = require('../../../config')
Page({

  /**
   * 页面的初始数据
   */
  data: {
    safeBottom: "",
    mobile: ''
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    // console.log(app.globalData, '===app.globalData')
    var that = this;
    that.setData({
      safeBottom: app.globalData.safeBottom,
      mobile: app.globalData.userInfo.mobile
    })
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },
  closeAccount() {
    let that = this;
    wx.showModal({
      title: '提示',
      content: '确认退出此账号！',
      success (res) {
        if (res.confirm) {
          WXAPI.request('POST', '/api/user/logoff', {}, (res) => {
            if (res.code == 0) {
              wx.showToast({
                title: '退出成功',
                icon: 'success',
                duration: 2000
              })
              wx.setStorageSync('accessToken', null)
              wx.setStorageSync('searchListXs', [])
              wx.setStorageSync('searchListJh', [])
              wx.setStorageSync('userType', null)
              wx.clearStorage()
              wx.exitMiniProgram({
                success(res) {
                
                }
              }) 
            }
          }, (err) => {
            wx.showToast({
              title: 'err.message',
              icon: 'error',
              duration: 2000
            })
          }, () => {
            console.log('next')
          })
        } else if (res.cancel) {
          console.log('用户点击取消')
        }
      }
    })
 

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {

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