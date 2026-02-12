// pages/login/login.js
const app = getApp()
var WXAPI = require('../../config')
Page({

  /**
   * 页面的初始数据
   */
  data: {
    code:"",
    phoneCode: "",
    getPhone: true,
    hasAuth : true,
    loginType: false, // true: 微信账号登录，false： 账号密码登录
    passwordType: true,
    phoneNum:'', //
    userName: "",
    password: ''
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    let that = this;
    wx.login({
      success(res) {
          if (res.code) {
              that.setData({
                  code: res.code
              });
            that.login()
          }
      },
      fail(res) {
          console.log('获取凭证失败!' + res);
      }
  })
    // WXAPI.post(')
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },
  login() {
    let that = this;
    console.log('login', that.data.code)
    WXAPI.request('POST', '/api/weixin/login', {"js_code": that.data.code}, (res) => {
      // console.log(res, "++++++++++");
      if (res.code == 0) {
        that.setData({
          getPhone: res.data.getPhone
        })
        wx.setStorage({
          "key":'accessToken',
          "data": res.data.token
        });
        wx.setStorage({
          "key":'searchListSx',
          "data": []
        });
        wx.setStorage({
          "key":'searchListJh',
          "data": []
        });
       
        if(that.data.getPhone == false) {
          console.log(that.data.getPhone, '==that.data.getPhone', that.data.getPhone == false)
          wx.navigateTo({
            url: '../index/index'
          });
        }
      } else{
        wx.showToast({
          title: res.resMsg,
          icon: 'none',
          duration: 2000
        })
      }
    }, (err) => {
      console.log(err)
    }, () => {
      console.log('next')
    })
  },
  getPhoneNumber(e) {
    let that = this;
    console.log(e.detail.code, '=== console.log(e.detail.code)')
    that.setData({
      phoneCode: e.detail.code
    })
    that.getPhone()
  },
  /**
   * 获取手机号码
   */
  getPhone() {
    let that = this;
    WXAPI.request('POST', '/api/weixin/getusernumber', {"code": that.data.phoneCode}, (res) => {
      console.log(res.code, res.data, '====登录信息接口')
      if (res.code == 0) {
        that.setData({
          userPhone: res.data.usernumber
        })
       
        that.tolist()
      }
    }, (err) => {
      console.log(err)
      wx.showToast({
        title: err.message,
        icon: 'error',
        duration: 2000
      })
    }, () => {
      console.log('next')
    })
  },
  
  /**密码是否显示 */
  checkType:function() {
    let that = this
    that.setData({
      passwordType: !that.data.passwordType
    })
    console.log(that.data.passwordType, '====passwordType')
  },
  onChangeName: function (event){
    let that = this;
    this.setData({
      userName: event.detail
    })
  },
  onChangePw: function (event) {
    let that = this;
    this.setData({
      password: event.detail
    })
  },
  tolist:function(){
    let that = this;
    // console.log(that.data.phoneNum, '===tolist')
    if (!!that.data.userName && !!that.data.password) {
      let data = {
        "userName": that.data.userName,
        "userPwd": that.data.password
      }
      WXAPI.request('POST', '/api/user/login', data, (res) => {
        console.log(res, "++++++++++");
        if (res.code == 0) {
          // res.data.userType  账号身份 3：司机 看后期是否要根据身份跳不同的页面
          wx.setStorage({
            "key":'userType',
            "data": res.data.userType // 3： 司机 
          });
          app.globalData.role =  res.data.userType
          
          console.log('===11111看后期是否要根据身份跳不同的页面')
          setTimeout(()=>{
            // wx.reLaunch({
            //   url: '../home/home' // TODO url: '../welcome/welcome'
            // })
            if(res.data.userType == 3) {
              wx.reLaunch({
                url: '/pages/index/index',
              })
            } else {
              wx.reLaunch({
                url: '/pages/info/info',
              })
            }
          },200);
       
          // wx.navigateTo({
          //   url: '../index/index'
          // });
        } else{
          wx.showToast({
            title: res.resMsg,
            icon: 'none',
            duration: 2000
          })
        }
      }, (err) => {
        console.log(err)
      }, () => {
        console.log('next')
      })
    } else {
      wx.showToast({
        title: '账号密码不能为空',
        icon: 'none',
        duration: 2000
      })
    }
  },
  /**切换到账号登录 */
  setAccount:function() {
    let that = this
    that.setData({
      loginType: !that.data.loginType
    })
    console.log(that.data.loginType, '====loginType')
  },
    // 拒绝 退出小程序
  refuseFn() {
    wx.exitMiniProgram({
      success(res) {}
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