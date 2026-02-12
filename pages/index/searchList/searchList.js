
const app = getApp()
var WXAPI = require('../../../config')
Page({

  /**
   * 页面的初始数据
   */
  data: {
    navH: 0,
    topStyle:'',
    type:'',
    showHis: true,
    listData: [],
    list:[ ],
    isMore: false,
    content: '',
    pageIndex: 1,
    pageSize: 20,
    busList: [],
    total: 0,
    purifyList: [],
    pageIndexPurify: 1,
    pageSizePurify: 20,
    purifyNum:'',
    totalPagePurify : '',
    hasData: true,
    totalPage: 0,
    isSearch: false
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    let that = this;
    // console.log(options.type, '====options', options)
    let listCon = []
    if(options.type == 0) {
      listCon =  wx.getStorageSync('searchListJh') ? wx.getStorageSync('searchListJh') : []
    } else {
      listCon = wx.getStorageSync('searchListXs') ? wx.getStorageSync('searchListXs') : []
    }
    that.setData({
      topStyle: [`top:${app.globalData.navHeight}px`] ,
      list: that.data.listData.slice(0, 10),
      isMore: false,
      listData : listCon,
      type: options.type
    })
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },
  /**
  * 获取设备数量
  */
 getPurify () {
  let that = this;
  wx.showLoading()
  let data = {
    content: that.data.content,
    pageIndex: that.data.pageIndexPurify,
    pageSize: that.data.pageSizePurify
    }
    WXAPI.request('POST', '/api/purification/getvehiclelistnew', data , (res) => {
      //加载完成停止当前页面下拉刷新
      wx.hideLoading()
      wx.stopPullDownRefresh()
     if (res.code == 0) {
       that.setData({
        purifyNum:res.data.totalCount,
        totalPagePurify:Math.ceil(res.data.totalCount/that.data.pageSizePurify) 
       })
       if(that.data.pageIndexPurify == 1) {
         that.setData({
           purifyList:res.data.dataList,
           hasData: res.data.dataList.length > 0
         })
       } else{
         that.setData({
          purifyList:[...that.data.purifyList,...res.data.dataList] 
         })
       }
     } else {
       console.log( '是否有权限等-------err')
       wx.navigateTo({
         url: '../login/login'
       });
     }
   }, (err) => {
     console.log(err, '---err')
   }, () => {
     console.log('next')
     wx.hideNavigationBarLoading() //完成停止加载
     wx.stopPullDownRefresh() //停止下拉刷新
   })
 },
  getvehiclelist () {
    let that = this;
    let data = {
      content: that.data.content,
      pageIndex:  that.data.pageIndex,
      pageSize:  that.data.pageSize,
      listData: that.data.listData.unshift(that.data.content)
    }
    WXAPI.request('POST', '/api/user/getvehiclelistnew', data , (res) => {
       //加载完成停止当前页面下拉刷新
       wx.stopPullDownRefresh()
      if (res.code == 0) {
        that.setData({
          totalPage:Math.ceil(res.data.totalCount/that.data.pageSize),
          total:  res.data.totalCount,
          hasData: res.data.totalCount > 0
        })
        res.data.dataList.forEach((item, index) =>{
          if(item.deviceList && item.deviceList.length>0){
            item.deviceNos = item.deviceList.map((a) => {
              return a.deviceNo
            }).join(',')
            item.posFlagitem = []
            item.deviceList.map(a =>{
              let list = {
                deviceNo : a.deviceNo,
                posFlag: a.posFlag
              }
              item.posFlagitem.push(list)
            })
            item.online  = item.deviceList.every(a => {
               return a.deviceStatus > 0
            })
            item.isFault  = item.deviceList.every(a => {
              return a.fogLevel > 0 || a.waterLevel > 0
            })
            item.state = item.deviceList.every(a => {
              return a.disinfectCount > 0 
            })
          }
        })
        // if(res.data.dataList && res.data.dataList.length>0) {
        //   res.data.dataList.
        // }
        if(that.data.pageIndex == 1) {
          that.setData({
            busList:res.data.dataList,
            totalPage:Math.ceil(res.data.totalCount/that.data.pageSize) 
          })
        } else{
          that.setData({
            busList:[...that.data.busList,...res.data.dataList] 
          })
        }
        console.log(that.data.busList)
      }
    }, (err) => {
      console.log(err, '---err')
    }, () => {
      console.log('next')
      wx.hideNavigationBarLoading() //完成停止加载
      wx.stopPullDownRefresh() //停止下拉刷新
    })
    let listArr =  [...new Set(that.data.listData)]
    wx.setStorage({
      key: 'searchListXs',
      data:  listArr.slice(0, 10)
    })
    wx.setStorage({
      key: 'searchListJh',
      data:  listArr.slice(0, 10)
    })
   },
  //显示全部搜索历史
  // showMore() {
  //   let that = this;
  //   that.setData({
  //     list: that.data.isMore ? that.data.listData.slice(0, 10) : that.data.listData,
  //     isMore: !that.data.isMore
  //   })
  // },
  /**
   * 删除历史搜索记录
   */
  deleteAll() {
    let that = this;
    wx.showModal({
      title: '提示',
      content: '确认删除所有历史记录',
      success (res) {
        if (res.confirm) {
         that.setData({
           listData: []
         })
         if(that.data.type ==0) {
          wx.setStorage({
            key: 'searchListJh',
            data: []
          })
         }else {
            wx.setStorage({
              key: 'searchListXs',
              data: []
            })
         }
        } else if (res.cancel) {
          console.log('用户点击取消')
        }
      }
    })
  },
  onKeyworkSearch(e) {
    let that = this;
    if( that.data.type == 0) {
      that.getPurify()
    } else {
      that.getvehiclelist()
    }
    that.setData({
      isSearch : true
    })
    },
  onChangeVal(e) {
    let that = this;
    console.log(e.detail, '===neir ')
    that.setData({
      content: e.detail
    })
  }, 
  setContent(e) {
    let that = this
    console.log(e.currentTarget)
    that.setData({
      content: e.currentTarget.dataset.text,
      isSearch: true
    })
    this.getvehiclelist()
  },
  /**
  * 跳转到车辆信息页面
  */
 toCarInfo(e) {
  let datas= {...e.detail}
  // console.log(datas , '-----------===e.currentTarget.dataset.deviceNo')
  wx.navigateTo({
    url: '../../carInfo/carInfo?deviceNos=' +  datas.deviceNos+ '&vehicleId=' +datas.vehicleid+ '&vehicleno='+ datas.vehicleno+'&deptname=' + datas.deptname +"&customNo="+ datas.customno+'&lineNo=' +datas.lineNo +'&disinfectTimeLong='+ datas.disinfectTimeLong +'&posFlagitem=' + datas.posFlagitem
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
    let that = this;
    console.log('页面相关事件处理函数--监听用户下拉动作')
    wx.showNavigationBarLoading() //在标题栏中显示加载
    if(that.data.pageIndex >1) {
      this.setData({
        pageIndex:  that.data.pageIndex - 1 
      })
      that.getvehiclelist()
    } else {
      that.getvehiclelist() // 需要更新设备状态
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
    console.log('页面上拉触底事件的处理函数-----')
    if(that.data.pageIndex < this.data.totalPage) {
      this.setData({
        pageIndex:  that.data.pageIndex + 1 
      })
      that.getvehiclelist()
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