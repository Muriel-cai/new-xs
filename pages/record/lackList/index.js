// pages/record/lackList/index.js
var WXAPI = require('../../../config')
Page({

  /**
   * 页面的初始数据
   */
  data: {
    num:10,
    lackList:[
      {
        customNo:'DD658',
        vehicleNo:'鲁B12345D',
      }
    ]
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.getList()
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },
  getList() {
    let that = this;
    wx.showLoading()
    WXAPI.request('POST', '/api/device/disinfectalertlist',  {} , (res) => {
      //加载完成停止当前页面下拉刷新
      wx.hideLoading()
      if (res.code == 0) {
        that.setData({
          lackList: res.data,
          num: res.data.length
        })
      }
    }, (err) => {
      console.log(err, '---err')
    }, () => {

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