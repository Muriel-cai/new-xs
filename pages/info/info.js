// pages/info/info.js
const app = getApp()
var WXAPI = require('../../config')
import * as echarts from '../../ec-canvas/echarts';
let chart = null;
/**历史消杀情况 */
function setTrendOption(chart, xAxis, series, showZoom) {
  // console.log(showZoom, '--showZoom',xAxis, series)
  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {            // 坐标轴指示器，坐标轴触发有效
        type: 'shadow'        // 默认为直线，可选为：'line' | 'shadow'
      }
    },
    grid: {
      top: '40',
      left: '20',
      right: '20',
      bottom: '20',
      containLabel: true
    },
    toolbox: {
      show: false
    },
    xAxis: {
      type: 'category',
      // boundaryGap: false,
      data: xAxis,
      axisTick: {
        alignWithLabel: true
      },
      axisLine: {
        lineStyle: {
          color: '#999'
        }
      },
    },
    yAxis: [
      {
        type: 'value',
        name: "次数",
        axisTick: { show: false },
        axisLine: {
          lineStyle: {
            color: '#999'
          }
        },
        axisLabel: {
          color: '#666' 
        }
      }
    ],
    series:[
      {
        name: '消杀数量',
        type: 'bar',    //
        barWidth:'50%', // 柱体宽度
        // label: {
        //   normal: {
        //     show: true,
        //     position: 'inside'
        //   }
        // },
        data:series ,
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 1, color: 'rgba(82, 180, 249, 0.15)' },
            { offset: 0, color: 'rgba(82, 180, 249, 0.8)' }
          ])
        }
      },
     
    ],
    dataZoom:{
      show: showZoom, // 为true 滚动条出现
      realtime: true,  
      type:'slider', // 有type这个属性，滚动条在最下面，也可以不行，写y：36，这表示距离顶端36px，一般就是在图上面。
      height: 20, // 表示滚动条的高度，也就是粗细。
      start: 0, // 表示默认展示20%～80%这一段。
      end:showZoom ? 20 : 100
    }
  };
  chart.setOption(option);
}
/**空气质量占比 */
function setAirp(chart,  param) {
  console.log(chart,  param)
  let airColor = ['#73DEB3', '#73A0FA', '#7585A2', '#F7C739', '#EB7E65', '#7D4343 ']
  let legendData = []
  param.map((item)=>{
    // console.log(item)
    legendData.push(item.name)
    // dataArr.push(item.value)
  })
  const option = {
      legend: {
          show: true,
          orient: 'vertical',
          right: '30',
          top: 'center',
          itemWidth: 10,             // 图例图形宽度
          itemHeight: 10,   
          selectedMode: false,
          data: legendData,
          textStyle: {
            color: 'rgba(0,0,0,0.60)',
            rich: {
              name: {
                width: 300,
              },
              unum: {
                width: 30,
                align: 'right'
              }
            }
          },
          formatter(name) {
            let val= 0
            param.forEach((item)=>{
              if(item.name == name){
              val = item.value
            }
            })
              return `${name}{unum|${val}%}`
          }
      },
      color: airColor,
      series: [
        {
          name: '空气质量占比',
          type: 'pie',
          radius: [50, 70],
          center: ['35%', '50%'],
          data: param,
          label: {
            show: false
          }
        }
      ]
    }
    chart.setOption(option);
}
/**空气质量分析 */
function setAirAnalysis(chart, param) {
  let lowData = []
  let highData = []
  param['lowData'].map((item) =>{
    lowData.push(item.value)
  })
  param['highData'].map((item) =>{
    highData.push(item.value)
  })
  console.log(param[lowData], '===param[lowData]', lowData)
  const option = {
    grid: {
      right: '-20%',
      containLabel: true
    },
    legend: {
      show: true,
      orient: 'vertical',
      //icon: 'circle',//图例形状
      top: 'center',
      right: 30,
      itemWidth: 10, // 图例标记的图形宽度。[ default: 25 ]
      itemHeight: 10, // 图例标记的图形高度。[ default: 14 ]
      itemGap: 10, // 图例每项之间的间隔。[ default: 10 ]横向布局时为水平间隔，纵向布局时为纵向间隔。
      textStyle: {
          fontSize: 12,
          color: 'rgba(0,0,0,0.60)'
      },
      data: ['最低值', '最高值'],
  },
    color: ['#5B8FF9','#5AD8A6'],
    tooltip: {
      show: false // 弹层数据去掉
    },
    radar: {
      center: ['35%', '50%'],
      // 外圆的位置
      radius: '65%',
      name: {
        textStyle: {
          color: '#999',
          fontSize: 14,
          fontWeight: 400,
          fontFamily: 'PingFangSC-Regular,PingFang SC',
          fontStyle: 'normal'
        }
      },
      // TODO:
      indicator: [
        {name: 'CHO2', max: 1000},
        {name: 'PM2.5',max: 1000},
        {name: 'TVOC', max: 1},
        {name: 'CO2',max: 5000},
        {name: '温度', max: 100},
        { name: '湿度',max: 100},
       ],
      splitArea: {
        // 坐标轴在 grid 区域中的分隔区域，默认不显示。
        show: false
        // areaStyle: {
        //   // 分隔区域的样式设置。
        //   color: ['rgba(255,255,255,0.19)'] // 分隔区域颜色。分隔区域会按数组中颜色的顺序依次循环设置颜色。默认是一个深浅的间隔色。
        // }
      },
      axisLine: {
        // 指向外圈文本的分隔线样式
        lineStyle: {
          color: '#E9E9E9'
        },
        symbol: 'none',
        // 设置为圆圈
        symbolSize: 0 // 设置圆圈大小为 8
      },
      splitLine: {
        lineStyle: {
          type: 'solid',
          color: '#E9E9E9',
          // 分隔线颜色
          width: 1 // 分隔线线宽
        }
      }
    },
    series: [
      {
      type: 'radar',
      symbolSize: 5,
      // 图形区域的边框宽度设置
      lineStyle: {
        width: 1
      },
      data: [{
        // TODO:
        value:[109,26,0.2,100,0,35],
        name: '最低值',
        areaStyle: {
          color: "#5B8FF9",
          opacity: 0.3
        },
        lineStyle: {width:2}, // 雷达的边线
        // areaStyle: {
        //   color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
        //     offset: 0,
        //     color: 'rgba(87,151,255,0.62)' // 0% 处的颜色
        //   },
        //     {
        //       offset: 1,
        //       color: 'rgba(87,151,255,0.11)' // 100% 处的颜色
        //     }]) //背景渐变色
        // },
        itemStyle: {
          // 折线拐点标志的样式。
          normal: {
            // 普通状态时的样式
            lineStyle: {
              width: 2
            },
            opacity: 0.3
          },
          emphasis: {
            // 高亮时的样式
            lineStyle: {
              width: 5
            },
            opacity: 0
          }
        },
        symbolSize: 0
      },
        {
          // TODO:
          value: [509,506,0.5,800,46,80],
          name: '最高值', 
          areaStyle: {
            color: "#5AD8A6",
            opacity: 0.3
          },
          lineStyle: {width:2}, // 雷达的边线
          itemStyle: {
            // 折线拐点标志的样式。
            normal: {
              // 普通状态时的样式
              lineStyle: {
                width: 2
              },
              opacity: 0.3
            },
            emphasis: {
              // 高亮时的样式
              lineStyle: {
                width: 5
              },
              opacity: 0
            }
          }
        }]
    }]
  }
  chart.setOption(option);
}
/**实时净化情况 */
function setRealTimes(chart, param) {
  const option = {
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
  },
  xAxis: [{
      type: 'category',
      boundaryGap: false,
      axisLine: {
          lineStyle: {
              color: 'rgba(0,0,0,0.45)' // X 轴坐标颜色
          }
      },
      data: ['00:00', '01:00', '02:00', '03:00', '04:00', '05:00', '06:00', '07:00', '08:00', '09:00', '10:00', '11:00','12:00','13:00']
  }],
  yAxis: [{
      type: 'value',
      name: '',
      axisTick: {
          show: false
      },
      axisLine: {
          lineStyle: {
              color: 'rgba(0,0,0,0.45)',// Y轴坐标颜色
              fontSize:12
          }
      },
      axisLabel: {
          margin: 10,
          textStyle: {
              fontSize: 14
          }
      },
      splitLine: {
          lineStyle: {
              color: '#fff' // Y轴内容线颜色（横线）
          }
      }
  }],
  series: [{
      name: '',
      type: 'line',
      showSymbol: false,
      lineStyle: {
          normal: {
              color: '#1890FF',   // 折线颜色
              width: 2,
          }
      },
      areaStyle: {
          normal: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                  offset: 0,
                  color: ' rgba(24,144,255,0.2)' // 折线底下区域渐变色
              }, {
                  offset: 0.8,
                  color: 'rgba(24,144,255,0.2)' // 折线底下区域渐变色
              }], false)
          }
      },
      data: [220, 215, 210, 220, 225, 210, 226, 235, 212, 225, 220, 236,180]
  }]
  }
  chart.setOption(option);
}
Page({
  /**
   * 页面的初始数据
   */
  data: {
    deptId:0,  // 所属部门ID
    ownDeptId: '',
    deptName: '',
    deviceNum:'', //设备号
    carNum: '',  //车辆数
    airCarNum:'',
    airDeviceNum:'', // 净化设备数量
    aironLineNum:'', // 净化设备在线数量
    airoffLineNum:'', // 净化设备离线数量
    hasAirDatas: true, // 是否有净化设备
    hasDisDatas: true, // 是否有消杀设备
    disCarNum:'',
    disDeviceNum:'', // 消杀设备数量
    disonLineNum:'', // 消杀设备在线数量
    disoffLineNum:'', // 消杀设备在线数量
    onlineNum :'' , // 在线数量
    offlineNum :'', //离线数量
    fluidNum :'', // 缺液数量
    dayCar:'' , //日消杀车辆
    dayXsNum:'', //日消杀次数
    dayXsPace:'', // 日消杀进度
    daylongNum:'', //日消杀时长
    hisDay:7,  // 
    xsNum : '' , // 消杀次数
    xsTimelong: '', // 消杀时长
    tabActive: 1,  //
    deviceBars: {
       // 将lazyLoad设为true后，就可手动初始化了
       lazyLoad:true
      // onInit: initChart
    },
    airProportions: {
      lazyLoad:true
    },
    airAnalysiss: {
      lazyLoad:true
    },
    realTimes:{
      lazyLoad:true 
    },
    airPValid : true
  },

  /**
   * 生命周期函数--监听页面加载  
   */
  onLoad(options) {
    console.log(options, '===options-=-', this.data, app.globalData)
    // this.getdevice()
    if(options && options.deptId && options.deptName){
      this.setData({
        deptId: options.deptId ,
        deptName:options.deptName
      })
    } else {
      console.log('测试用 后期需打开',options , options.deptId , options.deptName)
      this.getUserInfo()// 测试用 后期需打开
    }
    this.getAirEBNum()
    this.getDisEBNum()
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady(option) {
     // 初始化数据趋势 echarts
     console.log('-- 初始化数据趋势 echarts', option)
     this.getAirP()
     this.getAnalysis()
     this.getRealTimes()
  },
  /**获取部门信息 */
  getUserInfo() {
    let that = this;
    WXAPI.request('POST', '/api/user/getuserinfonew', {}, (res) => {
      if (res.code == 0) {
        app.globalData.userInfo = res.data
        that.setData({
          deptName: res.data.deptName,
          deptId: res.data.deptId,
          ownDeptId: res.data.deptId
        })
      } else{
        if(res.code == 1001 || res.code == 1002) { // 没有获取登录信息
          wx.navigateTo({
            url: '../login/login'
          });
        } else if(res.code == 1005 || res.code == 1004) {  // 没有权限
          that.setData({
            hasAuth : '2',
          })
        }
      }
    }, (err) => {
      console.log(err, '---err')
    }, () => {
      console.log('next')
    })
   },
   /**
  * 获取设备数量
  */
 getdevice () {
  let that = this;
  WXAPI.request('POST', '/api/stat/devicestat', {'deptId':that.data.deptId}, (res) => {
    if (res.code == 0) {
      console.log(res.data, '===getdevicecountres.data.totalCount/that.data.pageSize', res.data.totalCount/that.data.pageSize)
      // that.setData({
      //   equipmentNum: res.data.totalCount,
      //   totalPage:Math.ceil(res.data.totalCount/that.data.pageSize) 
      // })
    }
  }, (err) => {
    console.log(err, '---err')
  }, () => {
    console.log('next')
  })
 },
  // 去往获取所属机构页面
  getDepList() {
    wx.navigateTo({
      url: './branch/branch?ownDeptId='+ this.data.ownDeptId+'&deptId='+ this.data.deptId
    }) 
  },
  /**设置历史消杀记录 */
  setHis(e) {
    let that = this;
    that.setData({
      hisDay: e.currentTarget.dataset.num
    }) 
    this.getHisChart()
  },
  /**TAB 切换 */
  checkTab(e) {
    let that = this
    console.log(e.currentTarget)
    that.setData({
      tabActive: e.currentTarget.dataset.type
    })
    if(e.currentTarget.dataset.type == 1 ) {
      that.setData({
        carNum: that.data.airCarNum,
        deviceNum : that.data.airDeviceNum,
        onlineNum : that.data.aironLineNum , // 在线数量
        offlineNum :that.data.airoffLineNum, //离线数量
      })
      if(that.data.airDeviceNum > 0) {
        that.getAirP()
        that.getAnalysis()
        that.getRealTimes()
      }
    }
    if(e.currentTarget.dataset.type == 2 ) {
      that.setData({
        carNum: that.data.disCarNum,
        deviceNum :  that.data.disDeviceNum,
        onlineNum : that.data.disonLineNum , // 在线数量
        offlineNum :that.data.disoffLineNum, //离线数量
      })
      if(that.data.disDeviceNum > 0) {
        that.getHisChart()
      }
    }
  },
  /**获取净化统计数据（设备数 车辆数 在线数 离线数 ， */
  getAirEBNum () {
    let that = this;
    WXAPI.request('POST', '/api/purification/getstatinfo', {'deptId':that.data.deptId}, (res) => {
      if (res.code == 0) {
        console.log(res.data, '===净化countres.data.totalCount/that.data.pageSize', res.data.totalCount/that.data.pageSize)
        that.setData({
          deviceNum : res.data.deviceCount,
        })
        if(res.data.deviceCount >0) {
          that.setData({
            carNum: res.data.vehicleCount,
            airCarNum: res.data.vehicleCount,
            airDeviceNum: res.data.deviceCount,
            aironLineNum: res.data.online,
            airoffLineNum: res.data.offline,
            onlineNum : res.data.online , // 在线数量
            offlineNum : res.data.offline, //离线数量
            hasAirDatas: true
          })
          that.getAirP()
          that.getAnalysis()
          that.getRealTimes()
        } else {
          that.setData({
            hasAirDatas: false
          })
        }
       
      }
    }, (err) => {
      console.log(err, '---err')
    }, () => {
      console.log('next')
    })
  },
  /**获取消杀统计数据（设备数 车辆数 在线数 离线数 ，  */
  getDisEBNum () {
    let that = this;
    WXAPI.request('POST', '/api/stat/devicestat', {'deptId':that.data.deptId}, (res) => {
      if (res.code == 0) {
        console.log(res.data, '===消杀countres.data.totalCount/that.data.pageSize', res.data.totalCount/that.data.pageSize)
        if(res.data.vehicleCount >0) {
          that.setData({
            disCarNum: res.data.vehicleCount,
            carNum: res.data.vehicleCount,
            disDeviceNum: res.data.deviceCount,
            disonLineNum: res.data.onlineCount,
            disoffLineNum: res.data.offlineCount,
            fluidNum: res.data.alertCount,
            hasDisDatas: true
          })
          // that.getchart()
          that.getTadayData()
        } else {
          that.setData({
            hasDisDatas: false
          })
        }
       
      }
    }, (err) => {
      console.log(err, '---err')
    }, () => {
      console.log('next')
    })
  },
  /**消杀获取今日统计信息 */
  getTadayData() {
    let that = this;
    WXAPI.request('POST', '/api/stat/todaystat', {'deptId':that.data.deptId}, (res) => {
      if (res.code == 0) {
        let xspace = res.data.vehicleDisinfectCount/res.data.vehicleTotalCount
        that.setData({
          dayCar:res.data.vehicleDisinfectCount, //日消杀车辆
          dayXsNum:res.data.vehicleTotalCount, //日消杀次数
          dayXsPace:xspace.toFixed(2) , // 日消杀进度
          daylongNum:res.data.timeLong, //日消杀时长
        })
      }
    }, (err) => {
      console.log(err, '---err')
    }, () => {
      console.log('next')
    })
  },
  // 设置历史消杀数据
  setHisChart (xAxis, series) {
    let that = this;
    setTimeout(() => {
      this.deviceBar = this.selectComponent('#chartBar');
      // 初始化完成之后，直接获取后台数据进行绘制canvas
      this.deviceBar.init((canvas, width, height, dpr) => {
        // 获取组件的 canvas、width、height 后的回调函数
        // 在这里初始化图表
        const chart = echarts.init(canvas, null, {
          width: width,
          height: height,
          devicePixelRatio: dpr // new
        });
        // console.log(xAxis,'--', series)
        let showZoom = that.data.hisDay == 7 ? false : true
        // 将后台的值传递给 setTrendOption 方法
        setTrendOption(chart, xAxis, series,showZoom);
        // 将图表实例绑定到 this 上，可以在其他成员函数（如 dispose）中访问
        this.ecDataTrendChart = chart;
        // 注意这里一定要返回 chart 实例，否则会影响事件处理等 ,
        return chart;
      })
    })
  },
  getHisChart() {
    let that = this
    let data = {
      "deptId": that.data.deptId == 1000 ? 0 : that.data.deptId,
      "lastDays":Number(that.data.hisDay) 
    }
    WXAPI.request('POST', '/api/stat/history', data, (res) => {
      if (res.code == 0) {
        let times = res.data.totalTime
        let hour = parseInt(times / 3600); //小时
        let minutes = times - hour * 3600;
        let minute = parseInt(minutes / 60); // 分钟
        let second = minutes - minute * 60;
        let totalTimes= `${hour>0 ? hour+ "时" : ''}${minute>0 ? minute+ "分" : ''}${second>0 ? second+ "秒" : ''}`
        that.setData({
          totalCount: res.data.totalCount,
          totalTime: times >0 ? totalTimes :'0秒'
        })
        // console.log(res.data.dataList, '===dataList')
        let xAxis = []
        let series = []
        res.data.dataList.map((item, index)=>{
          xAxis.push(item.statDate.split('-').slice(1,3).join(''))
          series.push(item.totalCount)
          // 
        })
        that.setHisChart(xAxis, series)
      }
    }, (err) => {
      console.log(err, '---err')
    }, (xAxis) => {
      console.log('next---CES ', xAxis)
    })  
  },
  /**获取空气质量占比数据 */
  getAirP () {
    let that = this
    setTimeout(() => {
      // 初始化完成之后，直接获取后台数据进行绘制canvas
      this.airProportion = this.selectComponent('#chartAirProportion');
      this.airProportion.init((canvas, width, height, dpr) => {
        // 获取组件的 canvas、width、height 后的回调函数
        // 在这里初始化图表
        const chart = echarts.init(canvas, null, {
          width: width,
          height: height,
          devicePixelRatio: dpr // new
        });
        let param =  [
          {name: '优',value:'60'},
          {name: '良',value:'30'},
          {name: '轻度污染',value:'5'},
          {name: '中度污染',value:'2'},
          {name: '重度污染',value:'1'},
          {name: '严重污染',value:'1'}
        ]
        WXAPI.request('POST', '/api/purification/airlevelpercent', {'deptId':that.data.deptId}, (res) => {
          if (res.code == 0) {
            console.log(res.data)
            that.setData({
              airPValid: res.data.valid
            });
            let total = 0
            ;[0,1,2,3,4,5].map((item,index)=>{
              console.log(res.data.AQILevel1)
              total += res.data['AQILevel'+(item +1)]  // 计算总数 以便计算%
              param[item].value = res.data['AQILevel'+(item +1)]
            });
          }
        }, (err) => {
          console.log(err, '---err')
        }, () => {
          console.log('next')
        })
        // console.log(param, '----param')
        setAirp(chart, param);
        // 将图表实例绑定到 this 上，可以在其他成员函数（如 dispose）中访问
        this.ecDataTrendChart = chart;
        // 注意这里一定要返回 chart 实例，否则会影响事件处理等 ,
        return chart;
      })
    }, 10)
  },
  /**获取空气质量分析 */
  getAnalysis () {
    let that = this
    setTimeout(() => {
      this.airAnalysis =  this.selectComponent('#chartAirAnalysis');
      // 初始化完成之后，直接获取后台数据进行绘制canvas
      this.airAnalysis.init((canvas, width, height, dpr) => {
        // 获取组件的 canvas、width、height 后的回调函数
        const chart = echarts.init(canvas, null, {
          width: width,
          height: height,
          devicePixelRatio: dpr // new
        });
        WXAPI.request('POST', '/api/purification/airanalysis', {'deptId':that.data.deptId}, (res) => {
          if (res.code == 0) {
            let param = {
              lowData :[
                {name: 'CHO2',value: res.data.MinCH2O},
                {name: 'PM2.5',value: res.data.MinPM25},
                {name: 'TVOC',value: res.data.MinTVOC},
                {name: 'CO2',value: res.data.MinCO2},
                {name: '温度',value: res.data.MinTemp},
                {name: '湿度',value: res.data.MinHumi}
              ],
              highData : [
                {name: 'CHO2',value: res.data.MaxCH2O},
                {name: 'PM2.5',value: res.data.MaxPM25},
                {name: 'TVOC',value: res.data.MaxTVOC},
                {name: 'CO2',value: res.data.MaxCO2},
                {name: '温度',value: res.data.MaxTemp},
                {name: '湿度',value: res.data.MaxHumi}
              ]
            } 
            setAirAnalysis(chart, param);
            // 将图表实例绑定到 this 上，可以在其他成员函数（如 dispose）中访问
            this.ecDataTrendChart = chart;
            // 注意这里一定要返回 chart 实例，否则会影响事件处理等 ,
            return chart;
          }
        }, (err) => {
          console.log(err, '---err')
        }, () => {
          console.log('next')
        })
       
        })
    }, 10)
  },
  /**实时净化情况 */
  getRealTimes() {
    setTimeout(() => {
      this.realTime =  this.selectComponent('#chartRealTime');
      // 初始化完成之后，直接获取后台数据进行绘制canvas
      this.realTime.init((canvas, width, height, dpr) => {
        // 获取组件的 canvas、width、height 后的回调函数
        // 
        const chart = echarts.init(canvas, null, {
          width: width,
          height: height,
          devicePixelRatio: dpr // new
        });
        let param = {} 
        setRealTimes(chart, param);
        // 将图表实例绑定到 this 上，可以在其他成员函数（如 dispose）中访问
        this.ecDataTrendChart = chart;
        // 注意这里一定要返回 chart 实例，否则会影响事件处理等 ,
        return chart;
      })
    }, 10)
  },
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    // 自定义tabbar 需添加这个步骤  底部的颜色才会变化
     // 通过 getTabBar 接口获取组件实例，并调用 setData 更新选中态
     console.log( '===options--并调用 setData 更新选中态-options', this.data)
     this.getTabBar().setData({active: 0})
    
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