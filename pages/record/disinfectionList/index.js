// pages/record/record.js
const app = getApp()
var WXAPI = require('../../../config')
var common = require('../../../utils/util.js');
Page({
  data: {
    deptId:'',
    navigationBarAndStatusBarHeight: 0,
    tabStyle:0,
    purifyList:[
      {
        customNo:'ABS-456',
        vehicleId:300133,
        vehicleNo:'浙A56ED8',
        online: true
      },
      {
        customNo:'55656',
        vehicleId:300017,
        vehicleNo:'浙D45578',
        online: true
      },
      {
        customNo:'ABS-456',
        vehicleId:300133,
        vehicleNo:'浙A56ED8',
        online: true
      }
    ],
    navH: 0,
    searchText: '请输入自编号，所属机构等关键词',
    choseText: '日期选择',
    backTop: false,
    notesList:[],
    disinfection:[],
    recordList: [],
    customNo:"",
    vehicleNo:"",
    startDate:"",
    endDate:"",
    minDate: new Date(2023, 0, 1).getTime(),
    pageIndex: 1,
    pageSize: 20,
    totalPage: '',
    content:'',
    dataType:''
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    // console.log(options, '----')
    let that = this;
    this.setData({
      navH: app.globalData.navHeight,
      dataType: options.dataType
      // accessToken: wx.getStorageSync('accessToken--sothat--')
    });
    that.purifyonlinelist()
    that.getList()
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
    if(this.data.dataType != 'all') {
      this.getTabBar().init()
    }
  },
   /**tab切换 */
  tabClick(event) {
    // console.log(event.detail.name,'tab切换')
    this.setData({
      tabStyle: event.detail.name,
      content: ''
    })
  },
  /**获取空气质量监测设备在线列表 */
  purifyonlinelist() {
    let that = this;
    wx.showLoading()
    WXAPI.request('POST', '/api/device/purifyonlinelist',  {deptId:''} , (res) => {
      //加载完成停止当前页面下拉刷新
      wx.hideLoading()
      if (res.code == 0) {
        that.setData({
          purifyList: res.data.dataList,
        })
      }
    }, (err) => {
      console.log(err, '---err')
    }, () => {
      
    })
  },
  /**获取消杀记录信息 */
  getList() {
    let that = this;
    wx.showLoading()
    let data = {
      content:"",
      startDate:"",
      endDate:"",
      pageIndex: that.data.pageIndex,
      pageSize: that.data.pageSize
    }
    let url = app.globalData.role >3 ? '/api/driver/getdisinfectionrec' : '/api/user/getdisinfectionrec'
    WXAPI.request('POST',url , data , (res) => {
      //加载完成停止当前页面下拉刷新
      wx.hideLoading()
      wx.stopPullDownRefresh()
     if (res.code == 0) {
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
          notesList:[...new Set([...that.data.notesList, ...dataList])] ,
          disinfection: [...that.data.disinfection, ...res.data.dataList] 
        })
        console.log( that.data.notesList,'解析后的数据',that.data.disinfection)
      // if(that.data.pageIndex == 1) {
      //   that.setData({
      //     busList:res.data.dataList
      //   })
      // } else{
      //   that.setData({
      //     busList:[...that.data.busList,...res.data.dataList] 
      //   })
      // }
     }
     }, (err) => {
      console.log(err, '---err')
    }, () => {
      console.log('next')
      wx.hideNavigationBarLoading() //完成停止加载
      wx.stopPullDownRefresh() //停止下拉刷新
    })
  },
   /**
   * 回到顶部
   */
  backTopFun (e) {
    if (wx.pageScrollTo) {
        wx.pageScrollTo({
            scrollTop: 0
        })
    } else {
      wx.showToast({
        title: '提示',
        icon: 'none',
        content: '当前微信版本过低，暂无法使用该功能，请升级后重试。',
        duration: 2000
      })
    }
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
  /**获取消杀时间区间 */
  getTimeing(event) {
    let that = this
    console.log(event.detail, '获取时间--------', common.formatTime(event.detail[0]), common.formatTime(event.detail[1]))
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
  /**关闭时间选择器面板 */
  closePlan() {
    let that = this;
    that.setData({
      showPlan: false
    })
  },
 //获取下拉加载数据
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
  /**跳转到净化页面 */
  toPurify(e) {
    let that = this;
    // console.log( '----跳转到净化页面---', e.detail.vehicleId)
    let purifyVehicleId = e.detail.vehicleId
    wx.navigateTo({
      url: '../purifyInfo/index?vehicleId=' + purifyVehicleId 
    }) 
  },
  onKeyworkSearch(e) {
    let that = this;
    console.log(that.data.tabStyle, '==that.data.tabStyle')
    if(that.data.tabStyle == '1') {
      that.getList()
    } else {
      that.purifyonlinelist()
    }
    that.setData({
      isSearch : true
    })
  },
  onChangeVal(e) {
    let that = this;
    that.setData({
      content: e.detail
    })
    
  },
  onPageScroll(e) {
    let that = this;
    // console.log(e.scrollTop)
    that.setData({
      backTop:  e.scrollTop > 180 ? true : false
    })
    // console.log(e.scrollTop, that.data.backTop)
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
    let that = this;
    console.log('页面相关事件处理函数--监听用户下拉动作')
    wx.showNavigationBarLoading() //在标题栏中显示加载
    if(that.data.pageIndex >1) {
      this.setData({
        pageIndex:  that.data.pageIndex - 1 
      })
      that.getList()
    } else {
      wx.showToast({
        title: '已经是第一页啦！',
        icon: 'none',
        duration: 2000
      })
    }
  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {
    let that = this;
    // console.log(that.data.pageIndex , '---total', this.data.totalPage,'页面上拉触底事件的处理函数-----',that.data.pageIndex < this.data.totalPage )

    if(that.data.pageIndex < this.data.totalPage) { 
      that.setData({
        pageIndex:  that.data.pageIndex + 1 
      })
      that.getList()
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