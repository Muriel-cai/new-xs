
const app = getApp()
var amapFile = require('../../utils/amap-wx');
var config = require('../../utils/config.js');
const WXAPI = require('../../config');
Page({
  /**
   * 页面的初始数据
   */
  data: {
    safeBottom: '',
    deviceNo: '',
    vehicleId: '',
    timeLong: '',
    vehicleNo: '',
    deptName: '',
    customNo: '',
    userInfo: {},
    markers: [],
    hasPosition: false,
    latitude: '' ,
    longitude: '' ,
    cost: '',
    polyline: [],
    numberplate: '',
    busNum: '',
    equipmentNo: "", // 设备号
    department:"",
    carType: "",
    lineNo: '',
    deviceNos:[], 
    equipmentList: [],
    // disinfectionStatus :'',  // 上次消杀状态 0表示成功；1表示缺水；2表示水泵问题；3:表示水位传感器问题
    stateData: ['成功','缺水','水泵问题','水位传感器问题'],
    posFlagS: ['','前', '中', '后'],
    duration: "10",
    failText: "失败：蓄水箱异常",
    activeTime:'',
    equipNum : undefined,  // 设备数量
    disinfectTimeLong: undefined,  // 消杀时长
    equipXSNum: 0, // 判断几台设备在消杀
    posFlagitem: [],
    showState: false,
    workList:[],
    isCenter: true
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    var that = this;
    // console.log( '======444deviceNo----', options)
    that.mapCtx = wx.createMapContext('myMap')
    that.setData({
      safeBottom: app.globalData.safeBottom,
      deviceNo: options.deviceNo,
      customNo: options.customNo,
      vehicleId: options.vehicleId,
      vehicleNo: options.vehicleno,
      deptName: options.deptname,
      lineNo: options.lineNo,
      deviceNos:options.deviceNos ? options.deviceNos.split(',') : [],
      disinfectTimeLong: options.disinfectTimeLong,
      posFlagitem : options.posFlagitem ? JSON.parse(options.posFlagitem) : [],
      // deviceNos: ["221018330142","221018330164"], // 测试数据
      // vehicleId: '300001'
    })
    console.log(that.data, '===5555')
    that.getInfo()
  },
  /**
   * 获取车辆信息
   */
  getInfo() {
    let that = this;
    let data = {
      // deviceNo : that.data.deviceNos
    deviceList :that.data.deviceNos
    }
    WXAPI.request('POST', '/api/device/getinfonew', data , (res) => {  if (res.code == 0) {
      // console.log(res.data.dataList, '===dataListwx.hideLoading()')
      wx.hideLoading()
      if (res.code == 0) {
        // object.assign(
        let resData =  res.data.Devicelist
        let gpsIndex  =[]
        resData.map((item, index)=>{
          let posIndex = that.data.posFlagitem.filter(a => a.deviceNo == item.deviceNo)
          item.posFlag = posIndex[0].posFlag
          // console.log(item.online && item.status>0, '===item.online && item.status>0')
          if(item.online && item.status>0){
            item.isWorking = true;
            that.setData({
              equipXSNum : that.data.equipXSNum+1
            })
            console.log(that.data.equipXSNum)
          } else {
            item.isWorking = false;
          }
         
          that.setData({
            equipmentList: resData,
            equipNum: resData.length
          })
          if(item.gps.lat != 0 && item.gps.lng != 0) {
            gpsIndex.push(index) 
          }
        })
        if(gpsIndex.length>0){
          let a = gpsIndex[0]
          that.setData({
            hasPosition : true,
            latitude: resData[a].gps.lat,
            longitude: resData[a].gps.lng,
            activeTime: resData[a].activeTime,
            ['markers[0].latitude'] : resData[a].gps.lat,
            ['markers[0].longitude'] : resData[a].gps.lng
          })
          that.getAddress()
        }
      }
    }
    }, (err) => {
      console.log(err, '---err')
    }, () => {
      console.log('next')
    })
  },
  // 根据经纬度获取地址
  getAddress: function() {
    let that = this;
    var key = config.Config.key;
    var myAmapFun = new amapFile.AMapWX({key: key});
    let lnglat= that.data.longitude+','+that.data.latitude 
    myAmapFun.getRegeo({
      iconPath: "../../img/gongjiao.png",
      iconWidth: 40,
      iconHeight: 46,
      location: lnglat,
      success: function(data){
        var marker = [{
          id: data[0].id,
          latitude: that.data.latitude ,
          longitude: that.data.longitude,
          iconPath: data[0].iconPath,
          width: data[0].width,
          height: data[0].height,
          callout: {
            content:that.data.customNo + '\n'+ that.data.activeTime + '\n'+ data[0].name,
            padding:5,
            display:'always',
            textAlign:'center',
            borderRadius: 5
          }
        }]
        that.setData({
          markers: marker
        });
        console.log(that.data.markers, 'that.data.markers---')
      },
      fail: function(info){
        // wx.showModal({title:info.errMsg})
      }
    })
  },
  regionchange:function() {
    let that = this
    that.setData({
      isCenter : false
    })
  },
  moveTolocation:function() {
    let that = this
    that.mapCtx.moveToLocation({
      longitude: that.data.longitude,
      latitude: that.data.latitude,
      success: function () {
          console.log("成功将地图中心移到定位点")
          that.setData({
            isCenter : true
          })
      }
    })
  },
 // 刷新
  syncInfo: function() {
    let that = this;
    console.log('刷新--')
    wx.showLoading({
      title: '加载中',
    })
    that.getInfo()
  },
   // 实例化点标记
  addSelfMarker: function () {
    let that = this;
  },
  goDetail: function(){
    wx.navigateTo({
      url: '../navigation_car_detail/navigation?deviceNo=' +  that.data.deviceNo
    })
  },
   /**
   * 立即消杀
   */
  nowXSFun(e) {
    let that = this;
    let text = e.target.dataset.type == 'all' ? that.data.equipNum : '1'
      wx.showModal({
        title: '立即消杀',
        content: "确认"+ text + "台设备开始消杀",
        success (res) {
          wx.showLoading()
          if (res.confirm) {
            let data = []
            if (e.target.dataset.type == 'all'){
              that.data.deviceNos.map(a=>{
                // console.log(a, '===equipNum ')
                let item = {}
                item.deviceNo = a
                item.timeLong = Number(that.data.disinfectTimeLong) 
                data.push(item)
              })
            } else{
              let item ={
                deviceNo : e.target.dataset.type,
                timeLong: Number(that.data.disinfectTimeLong)
              }
              data.push(item)
            };
            WXAPI.request('POST', '/api/device/multidisinfection', data, (res) => {
              wx.hideLoading()
              if (res.code == 0) {
                res.data.map(item=>{
                  let posIndex = that.data.posFlagitem.filter(a => a.deviceNo == item.deviceNo)
                  let posState =   posIndex[0].posFlag
                  item.posFlag = that.data.posFlagS[posState]
                })
                that.setData({
                  workList : res.data,
                  showState : true
                })
                // wx.showToast({
                //   title: res.message,
                //   icon: 'success',
                //   duration: 2000
                // })
                that.getInfo()
              } else{
                wx.showToast({
                  title: res.message,
                  icon: 'error',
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
            
          }
        }
      })
  },
  /**
   * 停止消杀
   */
  stopWork(e) {
    let that = this; 
    let text = e.target.dataset.type == 'all' ? that.data.equipNum : '1'
    wx.showModal({
      title: '停止消杀',
      content: "确认"+ text + "台设备停止消杀",
      success (res) {
        if (res.confirm) {
          wx.showLoading({
            title: '正在停止消杀',
          })
          let data = []
            if (e.target.dataset.type == 'all'){
              that.data.deviceNos.map(a=>{
                // console.log(a, '===equipNum ')
                let item = {}
                item.deviceNo = a
                item.timeLong = Number(that.data.disinfectTimeLong) 
                data.push(item)
              })
            } else{
              let item ={
                deviceNo : e.target.dataset.type,
                timeLong: Number(that.data.disinfectTimeLong) 
              }
              data.push(item)
            };
          WXAPI.request('POST', '/api/device/multistopdisinfection', data, (res) => {
            wx.hideLoading()
            if (res.code == 0) {
              res.data.map(item=>{
                let posIndex = that.data.posFlagitem.filter(a => a.deviceNo == item.deviceNo)
                let posState =   posIndex[0].posFlag
                item.posFlag = that.data.posFlagS[posState]
              })
              that.setData({
                workList : res.data,
                showState : true
              })
              that.getInfo()
            } else{
              wx.showToast({
                title: res.message,
                icon: 'error',
                duration: 2000
              })
            }
          }, (err) => {
            // console.log(err, '---err')
            wx.showToast({
              title: err.message,
              icon: 'error',
              duration: 2000
            })
          }, () => {
            console.log('next')
          })

        } else if (res.cancel) {
          
        }
      }
    })
    
  },
  onClickHide() {
    this.setData({ showState: false });
  },
  /**
   * 去往消杀记录
   */
  getXSlist() {
    let that = this;
    // console.log( that.data.vehicleId, '====去往消杀记录 that.data.vehicleId')
    wx.navigateTo({
      url:"./disinfection/disinfection?vehicleId=" +  that.data.vehicleId
    })
  },
  /**
   * 去往车辆计划
   */
  vehiclePlan() {
    let that = this;
    wx.navigateTo({
      url: './vehiclePlan/vehiclePlan?deviceNo=' +  that.data.deviceNo
    })
  },
  bindMapTap: function(e) {
    console.log(e, '点击公交车图标---');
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