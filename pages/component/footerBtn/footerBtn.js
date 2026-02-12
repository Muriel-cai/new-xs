// pages/component/footerBtn/footerBtn.js
const app = getApp()
Component({
  options: {
    multipleSlots: true,
    addGlobalClass: true
  },
  properties: {
    btnText: {
      type: String,
      value: ''
    },
    extClass: {
      type: String,
      value: ''
    },
    iconName: {
      type: String,
      value: ''
    },
    btnText2: {
      type: String,
      value: ''
    },
    extClass2: {
      type: String,
      value: ''
    }
  },
  data:{
    safeBottom: ''
  },
  created: function () {
    // var app = getApp();
    console.log(app.globalData, '====小程序-------footer')
    that.setData({
      safeBottom: app.globalData.safeBottom,
    })
  },
  methods: {
  
  }
})

// Page({

//   /**
//    * 页面的初始数据
//    */
//   data: {
//     safeBottom: '',
//   },

//   /**
//    * 生命周期函数--监听页面加载
//    */
//   onLoad(options) {
//     that.setData({
      
//     })
//   },
//   nowFun: function (event) {
//     let value={};
//     // value.vehicleid = this.properties.vehicleId;
//     // value.deviceno = this.properties.deviceNo;
//     // value.vehicleno = this.properties.vehicleNo;
//     // value.deptname = this.properties.deptName;
//     // value.customno = this.properties.customNo
//     this.triggerEvent('nowFun', value);
//   },
//   secFun: function(event) {
//     this.triggerEvent('secFun')
//   },
//   /**
//    * 生命周期函数--监听页面初次渲染完成
//    */
//   onReady() {

//   },

//   /**
//    * 生命周期函数--监听页面显示
//    */
//   onShow() {

//   },

//   /**
//    * 生命周期函数--监听页面隐藏
//    */
//   onHide() {

//   },

//   /**
//    * 生命周期函数--监听页面卸载
//    */
//   onUnload() {

//   },

//   /**
//    * 页面相关事件处理函数--监听用户下拉动作
//    */
//   onPullDownRefresh() {

//   },

//   /**
//    * 页面上拉触底事件的处理函数
//    */
//   onReachBottom() {

//   },

//   /**
//    * 用户点击右上角分享
//    */
//   onShareAppMessage() {

//   }
// })