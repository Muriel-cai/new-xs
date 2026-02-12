// pages/carInfo/disinfection/disinfection.js
var WXAPI = require('../../../config');
var common = require('../../../utils/util.js');
Page({

  /**
   * 页面的初始数据
   */
  data: {
    deviceNo: '',
    vehicleId:'',
    choseText: '日期选择',
    showPlan: false,
    showState: false,
    notesList: [],
    disinfection: [],
    currentDate: new Date().getTime(),
    minDate:new Date(2023, 0, 1).getTime() ,
    formatDate(date) {
      date = new Date(date);
      return `${date.getYear()}-${date.getMonth() + 1}-${date.getDate()}`;
    },
    startTime:'',
    endTime: '',
    pageIndex: 1,
    pageSize: 100,
    totalPage: '',
    stateInfo: {}
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    var that = this;
    console.log(options, '===vehicleId----')
    that.setData({
      deviceNo: options.vehicleId,
      vehicleId: Number(options.vehicleId) 
      // deviceNo: "221018330001",// 测试数据
      // vehicleId: 300001
     
    })
    that.getdisinfectionlog()
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },
  getdisinfectionlog() {
    let that = this;
    let data = {
      vehicleId : that.data.vehicleId,
      startTime : that.data.startTime,
      endTime: that.data.endTime,
      pageIndex: that.data.pageIndex,
      pageSize: that.data.pageSize
    }
    WXAPI.request('POST', '/api/device/getdisinfectionlog', data , (res) => {  
      if (res.code == 0) {
        // console.log(res.data.dataList, '===getdisinfectionlog')
        let dataList = []
        res.data.dataList.map((item)=>{
          item.data = item && item.disinfectionTime ? item.disinfectionTime.split(' ')[0] : ''
          item.time = item && item.disinfectionTime ? item.disinfectionTime.split(' ')[1] : ''
          item.timeLong = item.timeLong >59 ?  parseInt(item.timeLong / 60) + '分' + parseInt(item.timeLong % 60) + '秒' : item.timeLong+'秒'
          dataList.push(item.data)
        })
        dataList = Array.from(new Set(dataList))
        that.setData({
          totalPage: Math.ceil(res.data.totalCount/that.data.pageSize),
          notesList:[...that.data.notesList, ...dataList] ,
          disinfection: [...that.data.disinfection, ...res.data.dataList] 
        })
        // console.log(that.data, '===notesList')
      }
    }, (err) => {
      console.log(err, '---err')
    }, () => {
      console.log('next')
    })
  },
  setNewData(data) {
    let newArray= [];
    
  },
  /**
   * 选择时间
   */
  choseTime(e) {
    let that = this;
    that.setData({
      showPlan: true
    })
  },
  onInput(event) {
    this.setData({
      currentDate: event.detail,
    });
  },
  getTimeing(event) {
    let that = this
    // console.log(event.detail, '获取时间--------', common.formatTime(event.detail[0]), common.formatTime(event.detail[1]))
    that.setData({
      startTime: common.formatTime1(event.detail[0]),
      endTime: common.formatTime1(event.detail[1]),
      showPlan: false,
      choseText: common.formatData1(event.detail[0])+ '-'+ common.formatData1(event.detail[1])
    });
    that.setData({
      disinfection: []
    })
    that.getdisinfectionlog()
  },
  closePlan() {
    let that = this;
    that.setData({
      showPlan: false
    })
  },
  onClickHide() {
    let that = this;
    that.setData({
      showState: false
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
   * 显示消杀情况
   */
  getState(e) {
    let that = this
    console.log(e, '显示消杀情况')
    let stateInfo = 
    that.setData({
      stateInfo: e.currentTarget.dataset.all,
      showState: true
    })
  },
  onClickHide() {
    this.setData({ showState: false });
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
    // let that = this;
    // console.log('页面相关事件处理函数--监听用户下拉动作')
    // wx.showNavigationBarLoading() //在标题栏中显示加载
    // if(that.data.pageIndex >1) {
    //   this.setData({
    //     pageIndex:  that.data.pageIndex - 1 
    //   })
    //   that.getdisinfectionlog()
    // } else {
    //   wx.showToast({
    //     title: '已经是第一页啦！',
    //     icon: 'none',
    //     duration: 2000
    //   })
    // }
  },

  /**
   * 页面上拉触底事件的处理函数 
   */
  onReachBottom() {
    let that = this;
    console.log('页面上拉触底事件的处理函数-----')
    if(that.data.pageIndex < this.data.totalPage) {
      this.setData({
        pageIndex:  that.data.pageIndex + 1 
      })
      that.getdisinfectionlog()
    } else {
      wx.showToast({
        title: '已经是最后一页啦！',
        icon: 'none',
        duration: 2000
      })
    }
  },
  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})