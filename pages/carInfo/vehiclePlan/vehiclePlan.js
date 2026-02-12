// pages/carInfo/vehiclePlan/vehiclePlan.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    deviceNo: '',
    planList: [
      {
        data: '周一',
        itemList: [
          {
            time: '10:34',
            timeLone : 10,
            state: 1 // 1.启用 2 停用
          },
          {
            time: '15:30',
            timeLone : 10,
            state: 2 // 1.启用 2 停用
          },
          {
            time: '22:30',
            timeLone : 10,
            state: 1 // 1.启用 2 停用
          },
        ]
      },
      {
        data: '周二',
        itemList: [
          {
            time: '10:34',
            timeLone : 10,
            state: 2 // 1.启用 2 停用
          },
          {
            time: '15:30',
            timeLone : 10,
            state: 2 // 1.启用 2 停用
          },
          {
            time: '22:30',
            timeLone : 10,
            state: 1 // 1.启用 2 停用
          },
        ]
      },  
      {
        data: '周三',
        itemList: [
          {
            time: '10:34',
            timeLone : 10,
            state: 1 // 1.启用 2 停用
          },
          {
            time: '15:30',
            timeLone : 10,
            state: 2 // 1.启用 2 停用
          },
          {
            time: '22:30',
            timeLone : 10,
            state: 1 // 1.启用 2 停用
          },
        ]
      },
      {
        data: '周四',
        itemList: [
          {
            time: '10:34',
            timeLone : 10,
            state: 1 // 1.启用 2 停用
          },
          {
            time: '15:30',
            timeLone : 10,
            state: 2 // 1.启用 2 停用
          },
          {
            time: '22:30',
            timeLone : 10,
            state: 1 // 1.启用 2 停用
          },
        ]
      },
      {
        data: '周五',
        itemList: [
          {
            time: '10:34',
            timeLone : 10,
            state: 1 // 1.启用 2 停用
          },
          {
            time: '15:30',
            timeLone : 10,
            state: 2 // 1.启用 2 停用
          },
          {
            time: '22:30',
            timeLone : 10,
            state: 1 // 1.启用 2 停用
          },
        ]
      },
      {
        data: '周六',
        itemList: [
          {
            time: '10:34',
            timeLone : 10,
            state: 1 // 1.启用 2 停用
          },
          {
            time: '15:30',
            timeLone : 10,
            state: 2 // 1.启用 2 停用
          },
          {
            time: '22:30',
            timeLone : 10,
            state: 1 // 1.启用 2 停用
          },
        ]
      },
      {
        data: '周日',
        itemList: [
          {
            time: '10:34',
            timeLone : 10,
            state: 1 // 1.启用 2 停用
          },
          {
            time: '15:30',
            timeLone : 10,
            state: 2 // 1.启用 2 停用
          },
          {
            time: '22:30',
            timeLone : 10,
            state: 1 // 1.启用 2 停用
          },
        ]
      }

    ]
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    var that = this;
    console.log(options, '===deviceNo----')
    that.setData({
      // deviceNo: "221018330001" // 测试数据
      deviceNo: options.deviceNo
    })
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