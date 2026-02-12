// pages/carInfo/operation/operation.js
const app = getApp()
var common = require('../../utils/util.js');
var WXAPI = require('../../config')
Page({

  /**
   * 页面的初始数据
   */
  data: {
    loading: false,
    safeBottom: "",
    deviceNo: '',
    status : '', // 0-空闲 1-工作中
    showPlan: false,
    tabState: 1,
    duration: "",
    durationYy: '',
    Timing: '',
    timeType: '-1',
    isEdit: false,
    hasTime: ['10','20','30', '40'],
    tabData: [
      {
        text: "立即消杀",
        id: 1
      },
      {
        text: "定时消杀",
        id: 2
      }
    ],
    minHour: 0,
    maxHour: 24, 
    currentDate: `${new Date().getHours()}:${new Date().getMinutes()}`,
    minDate: new Date().getTime()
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
  },
  // 切换Tab
  onChange(e){
    let that = this;
    console.log(e.currentTarget.dataset)
    // 1 立即消杀 2 定时消杀
    that.setData({
      tabState: e.currentTarget.dataset.id
    })
    that.checkEdit()
  },
  setTime(e) {
    let that = this;
    that.setData({
      showPlan: true
    })
    that.setData({
      isEdit:that.data.tabState == 1 ?  !!that.data.duration : !!that.data.durationYy && !!that.data.Timing
    })
  },
  /**
   * 点击修改时间
   */
  changTime(e) {
    let that = this;
    that.setData({
      timeType:  e.currentTarget.dataset.index
    })
    if(this.data.tabState == 1) {
      that.setData({
        duration: e.currentTarget.dataset.num
      })
    } else {
      that.setData({
        durationYy: e.currentTarget.dataset.num
      })
    }
    that.checkEdit()
  },
  onChangeTimeLone (event){
    let that = this;
    console.log( event.detail, '=== event.detail')
    if(that.data.tabState == 1) {
      that.setData({
        duration: event.detail
      })
    }else {
      that.setData({
        durationYy: event.detail
      })
    }
    that.setData({
      isEdit:that.data.tabState == 1 ?  !!that.data.duration : !!that.data.durationYy && !!that.data.Timing
    })
  },
  onInput(event) {
    console.log(event.detail, '切换获取时间')
    this.setData({
      currentDate: event.detail,
    });
  },
  getTimeing(event) {
    let that = this
    console.log(event.detail, '获取时间', event)
    that.setData({
      Timing: event.detail,
      showPlan: false
    });
    that.checkEdit()
  },
  checkEdit() {
    let that = this;
    that.setData({
      isEdit:that.data.tabState == 1 ?  !!that.data.duration : !!that.data.durationYy && !!that.data.Timing
    })
  },
  closePlan() {
    let that = this;
    that.setData({
      showPlan: false
    })
  },
  /**
   * 设置消杀
   */
  nowXSFun() {
    let that = this
    if(!that.data.isEdit) {
      wx.showToast({
        title: '请先填写信息！',
        icon: 'error',
        duration: 2000
      })
      return
    }
    wx.showModal({
      content: that.data.tabState == 1 ? '确定立即消杀' : "确定定时消杀",
      success (res) {
        if (res.confirm) {
          that.getMode()
        } else if (res.cancel) {
          console.log('用户点击取消')
        }
      }
    })
  },
  getMode() {
    let that = this;
    wx.showLoading({
      title: '执行中',
    })
    let nowData = common.formatData(new Date())+' '+ that.data.Timing+ ":00"
    let data = {
      deviceNo: that.data.deviceNo,
      timeLong: that.data.tabState == 1 ? Number(that.data.duration) :Number(that.data.durationYy),
      stime : nowData
    }
    let url = that.data.tabState== 1 ? '/api/device/disinfection' : '/api/device/disinfectiontime'
    WXAPI.request('POST', url, data, (res) => {
      wx.hideLoading()
      if (res.code == 0) {
        console.log(res.data, '===disinfection', that.data)
        wx.showToast({
          title: '命令下发成功！',
          icon: 'success',
          duration: 2000
        })
      } else{
        wx.showToast({
          title: res.message,
          icon: 'error',
          duration: 2000
        })
      }
    }, (err) => {
      wx.hideLoading()
      console.log(err, '---err')
    }, () => {
      console.log('next')
    })
    
  },
  /**
   * 停止消杀
   */
  stopXs() {
    let that = this; 
    wx.showModal({
      title: '确定停止消杀',
      success (res) {
        if (res.confirm) {
          WXAPI.request('POST', '/api/device/stopdisinfection', {deviceNo : that.data.deviceNo}, (res) => {
            if (res.code == 0) {
              wx.showToast({
                title: res.message,
                icon: 'success',
                duration: 2000
              })
            }
          }, (err) => {
            console.log(err, '---err')
            wx.showToast({
              title: err.message,
              icon: 'error',
              duration: 2000
            })
          }, () => {
            console.log('next')
          })

        } else if (res.cancel) {
          wx.showToast({
            title: '已取消',
            icon: 'success',
            duration: 2000
          })
        }
      }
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