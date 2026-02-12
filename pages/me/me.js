// pages/me/me.js
const app = getApp()
var WXAPI = require('../../config')
Page({

  /**
   * 页面的初始数据
   */
  data: {
    userName:'',
    phoneNum: "",
    corporation: " ",
    deptName:'',
    avatar: ""
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    var that = this;
    console.log(options, '===deviceNo----', )
    that.setData({
      safeBottom: app.globalData.safeBottom,
      deviceNo: options.deviceNo,
      status: options.status,
      // deviceNo: "221018330001", // 测试数据
      // status: 1,
     
    })
    this.getUserInfo()
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },
 /**
  * 获取个人信息
  */
 getUserInfo() {
  let that = this;
  WXAPI.request('POST', '/api/user/getuserinfonew', {}, (res) => {
    if (res.code == 0) {
      app.globalData.userInfo = res.data
      that.setData({
        hasAuth : '1',
        phoneNum: res.data.mobile,
        userName: res.data.userName,
        corporation: "青岛城运集团温馨巴士 ",
        deptName: res.data.deptName,
        avatar: res.data.avantar
      })
    } else{
      if(res.code == 1001 || res.code == 1002) { // 没有获取登录信息
        wx.navigateTo({
          url: '../login/login'
        });
      } else if(res.code == 1005 || res.code == 1004) {  // 没有权限
        that.setData({
          hasAuth : '2',
        })
      }
      
    }
  }, (err) => {
    console.log(err, '---err')
  }, () => {
    console.log('next')
  })
 },
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    // 通过 getTabBar 接口获取组件实例，并调用 setData 更新选中态
    this.getTabBar().init()
    // this.getTabBar().setData({active: 2})
  },
  toAccount() {
    wx.navigateTo({
      url: './account/account'
    }) 
  },
  toCompany() {
    wx.navigateTo({
      url: './company/company'
    }) 
  },
  /**
   * 返回上一页
   */
  handerback: function (e) {
    let self = this;
    wx.navigateBack({
      delta: 1,  // 返回上一级页面。
      success: function () {
        console.log('成功！')
      }
    })
  },
  /**
   *  返回首页
   */
  handerhome: function () {
    let self = this;
    wx.switchTab({
      url: '../index/index'
    })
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