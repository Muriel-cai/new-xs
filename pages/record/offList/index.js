// pages/record/offList/index.js
var WXAPI = require('../../../config')
Page({

  /**
   * 页面的初始数据
   */
  data: {
    offDisNum:'',
    offPurifyNum: '',
    status: 1,
    XSList :[],
    JHList :[],
    offList:[]
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    let that = this
    that.getJHList()
    that.getXSList()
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

  },
  setType(e) {
    let that = this
    // console.log(e.currentTarget, that.data)
    that.setData({
      status: e.currentTarget.dataset.type,
    })
    if( e.currentTarget.dataset.type == 1) {
      that.setData({
        offList: that.data.JHList,
      })
    } else {
      that.setData({
        offList: that.data.XSList,
      })
    }
  },
  getJHList() {
    let that = this;
    wx.showLoading()
    WXAPI.request('POST', '/api/device/purifyofflist',  {} , (res) => {
      //加载完成停止当前页面下拉刷新
      wx.hideLoading()
      if (res.code == 0) {
        console.log('===777')
        that.setData({
          JHList: res.data,
          offList:res.data,
          offPurifyNum: res.data.length
        })

      }
    }, (err) => {
      console.log(err, '---err')
    }, () => {
      
    })
  },
  getXSList() {
    let that = this;
    wx.showLoading()
    WXAPI.request('POST', '/api/device/disinfectofflist',  {} , (res) => {
      //加载完成停止当前页面下拉刷新
      wx.hideLoading()
      if (res.code == 0) {
        that.setData({
          XSList: res.data,
          offDisNum:  res.data.length
        })
      }
    }, (err) => {
      console.log(err, '---err')
    }, () => {
      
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