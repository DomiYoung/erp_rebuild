<!--
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-08-26 14:43:11
 * @LastEditors: WangQi
 * @LastEditTime: 2023-12-06 11:49:13
-->
<template>
  <div class="heroesRank">
    <el-container class="bodyBeautiful">
      <el-header class="topHeader" style="height:20vh">
        <!-- <el-row class="grid-content-topheader" :gutter="20" justify="center" type="flex" align="middle">
          <el-col :span="12">
            <div class="grid-content bg-purple text-center">
              <b>分销月度销售排行</b>
            </div>
          </el-col>
        </el-row> -->
      </el-header>
      <el-header class="topHeader " style="height: 46vh">
        <el-row :style="headerRow" :gutter="20" class="w100 flex_center_center">
          <el-col :span="8">
            <div class="topSecondContainer">
              <div class="topContainerInfo flex_center_center">
                <div class="text-align-center line-height-12 special-position">
                  <div class="infoRank">
                    <!-- top -->
                    <img src="../../assets/rankImage/NO.2.png"/>
                  </div>
                  <div class="infoName">
                    <!-- name -->
                    <h3 class="rgba-color-text">{{ second.name }}</h3>
                    <h3 class="rgba-color-text">{{ second.nick_name }}</h3>
                  </div>
                </div>
                <div class="infoAvatar">
                  <!-- headimg -->
                  <img :src="second.icon" class="avatarImg"/>
                  <img class="crown" src="../../assets/rankImage/silver.png"/>
                </div>
              </div>
              <div class="topContainerMoney flex_center_center flex_column">
                <p class="text-shadow">销售金额</p>
                <div class="flex_center_end w100">
                  <span class="money ft50">
                    {{ amountFormat(second.amount) }}</span>
                  <div v-if="'rankFloatVal' in second" class="append">
                    <img :src="second.rankFloatVal==0?arrowbalance:second.rankFloatVal>0?arrowUp:arrowDown" class="arrow" />
                    <span :class="second.rankFloatVal==0?'rankmove balancecolor':second.rankFloatVal>0?'rankmove upcolor':'rankmove downcolor'">{{ second.rankFloatVal==0?"":second.rankFloatVal }}</span>
                  </div>
                </div>
              </div>
            </div>
          </el-col>
          <el-col :span="8">
            <div class="topFirstContainer">
              <div class="topContainerInfo flex_center_center">
                <div class="text-align-center line-height-12 special-position">
                  <div class="infoRank">
                    <!-- top -->
                    <img src="../../assets/rankImage/NO.1.png"/>
                  </div>
                  <div class="infoName">
                    <!-- name -->
                    <h3 class="rgba-color-text">{{ first.name }}</h3>
                    <h3 class="rgba-color-text">{{ first.nick_name }}</h3>
                  </div>
                </div>
                <div class="infoAvatar">
                  <!-- headimg -->
                  <img :src="first.icon" class="avatarImg"/>
                  <img class="crown" src="../../assets/rankImage/gold.png"/>
                </div>
              </div>
              <div class="topContainerMoney flex_center_center flex_column">
                <p class="text-shadow">销售金额</p>
                <div class="flex_center_end w100">
                  <span class="money ft50">
                    {{ amountFormat(first.amount) }}</span>
                  <div v-if="'rankFloatVal' in first" class="append">
                    <img :src="first.rankFloatVal==0?arrowbalance:first.rankFloatVal>0?arrowUp:arrowDown" class="arrow" />
                    <span :class="first.rankFloatVal==0?'rankmove balancecolor':first.rankFloatVal>0?'rankmove upcolor':'rankmove downcolor'">{{ first.rankFloatVal==0?"":first.rankFloatVal }}</span>
                  </div>
                </div>
              </div>
            </div>
          </el-col>
          <el-col :span="8">
            <div class="topThirdContainer">
              <div class="topContainerInfo flex_center_center">
                <div class="text-align-center line-height-12 special-position">
                  <div class="infoRank">
                    <!-- top -->
                    <img src="../../assets/rankImage/NO.3.png"/>
                  </div>
                  <div class="infoName">
                    <!-- name -->
                    <h3 class="rgba-color-text">{{ three.name }}</h3>
                    <h3 class="rgba-color-text">{{ three.nick_name }}</h3>
                  </div>
                </div>
                <div class="infoAvatar">
                  <!-- headimg -->
                  <img :src="three.icon" class="avatarImg"/>
                  <img class="crown" src="../../assets/rankImage/copper.png"/>
                </div>
              </div>
              <div class="topContainerMoney flex_center_center flex_column">
                <p class="text-shadow">销售金额</p>
                <div class="flex_center_end w100">
                  <span class="money ft50">{{ amountFormat(three.amount) }}</span>
                  <div v-if="'rankFloatVal' in three" class="append">
                    <img :src="three.rankFloatVal==0?arrowbalance:three.rankFloatVal>0?arrowUp:arrowDown" class="arrow" />
                    <span :class="three.rankFloatVal==0?'rankmove balancecolor':three.rankFloatVal>0?'rankmove upcolor':'rankmove downcolor'">{{ three.rankFloatVal==0?"":three.rankFloatVal }}</span>

                  </div>
                </div>
              </div>
            </div>
          </el-col>
        </el-row>
      </el-header>
      <el-main>
        <el-row :gutter="20" class="herotabelBackground">
          <div class="table-container-box">
            <el-col :span="12">
              <el-table :header-cell-style="headerTableClass" :data="topAverage" border class="herotable" style="width: 100%;">
                <el-table-column prop="rank" label="排名" width="80" align="center"/>
                <el-table-column prop="name" label="姓名" width="180" align="center"/>
                <el-table-column prop="nick_name" label="昵称" width="180" align="center"/>
                <el-table-column prop="group_name" label="组别" width="80" align="center"/>
                <el-table-column prop="amount" label="销售金额" align="center">
                  <template slot-scope="scope">
                    <el-row :gutter="20">
                      <el-col :span="18" style="text-align:right">{{ amountFormat(scope.row.amount) }}</el-col>
                      <el-col v-if="'rankFloatVal' in scope.row" :span="6">
                        <div :class="scope.row.rankFloatVal==0?'grid-content bg-purple balancecolor':scope.row.rankFloatVal>0?'grid-content bg-purple upcolor':'grid-content bg-purple downcolor'">
                          <img :src="scope.row.rankFloatVal==0?arrowbalance:scope.row.rankFloatVal>0?arrowUp:arrowDown" /> {{ scope.row.rankFloatVal==0?'':scope.row.rankFloatVal }}
                        </div>
                      </el-col>
                    </el-row>
                  </template>
                </el-table-column>
              </el-table>
            </el-col>
            <el-col :span="12">
              <el-table :data="bottomAverage" :header-cell-style="headerTableClass" border class="herotable" style="width: 100%;">
                <el-table-column prop="rank" label="排名" width="80" align="center"/>
                <el-table-column prop="name" label="姓名" width="180" align="center"/>
                <el-table-column prop="nick_name" label="昵称" width="180" align="center"/>
                <el-table-column prop="group_name" label="组别" width="80" align="center"/>
                <el-table-column prop="amount" label="销售金额" align="center">
                  <template slot-scope="scope">
                    <el-row :gutter="20">
                      <el-col :span="18" style="text-align:right">{{ amountFormat(scope.row.amount) }}</el-col>
                      <el-col v-if="'rankFloatVal' in scope.row" :span="6">
                        <div :class="scope.row.rankFloatVal==0?'grid-content bg-purple balancecolor':scope.row.rankFloatVal>0?'grid-content bg-purple upcolor':'grid-content bg-purple downcolor'">
                          <img :src="scope.row.rankFloatVal==0?arrowbalance:scope.row.rankFloatVal>0?arrowUp:arrowDown" /> {{ scope.row.rankFloatVal==0?'':scope.row.rankFloatVal }}
                        </div>
                      </el-col>
                    </el-row>
                  </template>
                </el-table-column>
              </el-table>
            </el-col>
          </div>
        </el-row>
      </el-main>
      <el-footer>
        <el-row>
          <el-col class="text-right totalInfo rgba-color-text">
            <span>总计：{{ amountFormat(totalAmount) }}</span>
          </el-col>
        </el-row>
      </el-footer>
    </el-container>
  </div>
</template>

<script>
import tableHeader from '@/assets/rankImage/tableHeader.png'
import arrowbalance from '@/assets/rankImage/arrowbalance.png'
import arrowUp from '@/assets/rankImage/arrowUp.png'
import arrowDown from '@/assets/rankImage/arrowDown.png'
import { GetSalesRankList } from '@/api/heroesRank'
import { amountFormat } from '@/utils/index'
import { nextTick } from 'q'

export default {
  name: 'HeroesRank',
  data() {
    return {
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      first: {},
      second: {},
      three: {},
      topAverage: [], // 上半圈
      bottomAverage: [], // 下半圈
      sessionData: [], // 存储在session中的数据
      currentTime: '',
      headerTableClass: {
        background: 'transparent',
        color: '#fefefe',
        fontSize: '30px',
        lineHeight: '2',
        padding: '0'
      },
      headerRow: {
        backgroundImage:
          'url(' + require('../../assets/rankImage/whiteBack.png') + ') ',
        backgroundPosition: 'bottom',
        backgroundRepeat: 'no-repeat',
        backgroundSize: '100%',
        height: '100%',
        zIndex: 1
      },
      arrowbalance: arrowbalance,
      arrowUp: arrowUp,
      arrowDown: arrowDown,
      totalAmount: 0
    }
  },
  computed: {},
  watch: {
    currentTime: {
      handler: function(newVal, oldVal) {
        console.log(newVal)
      },
      immediate: true
    }
  },
  created() {
    const date = new Date()
    const year = date.getFullYear()
    let month = '1' || date.getMonth() + 1
    const hour = date.getHours() // 获取当前小时数(0-23)
    const mins = date.getMinutes() // 获取当前分钟数(0-59)
    const secs = date.getSeconds() // 获取当前秒数(0-59)
    month = month < 10 ? '0' + month : month
    // this.$set(this.listQuery,'statistics_month', year+'-'+month);
    this.currentTime = `${hour}:${mins}:${secs}`
    this.getSalesRankList()
    this.countDown()
  },

  methods: {
    getSalesRankList() {
      GetSalesRankList(this.listQuery).then(response => {
        if (response.data.res_status_code == 0) {
          const data_list = response.data.res_content.data_list
          if (data_list.length > 0) {
            const cpData = data_list.slice(0)
            this.$nextTick(() => {
              const sessionData = JSON.parse(
                localStorage.getItem('fxHeroRankList')
              )
              if (sessionData && sessionData.length > 0) {
                const compareData = sessionData.reduce((pre, cur) => {
                  data_list.forEach(item => {
                    if (cur.id === item.id) {
                      item['rankFloatVal'] = cur.rank - item.rank
                    }
                  })
                  pre = data_list
                  return pre
                }, [])
                localStorage.setItem('fxHeroRankList', JSON.stringify(cpData))
                this.dataOperation(compareData)
              } else {
                localStorage.setItem('fxHeroRankList', JSON.stringify(cpData))
                this.dataOperation(cpData)
              }
            })
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description:
     * @param {type}
     * @return {type}
     */
    dataOperation(data) {
      const averageLen = 11
      this.first = data[0]
      this.second = data[1]
      this.three = data[2]
      const needtohandleData = data.slice(3)
      needtohandleData.forEach((item) => {
        if (item.rank % 2 === 0) {
          this.topAverage.push(item)
        } else {
          this.bottomAverage.push(item)
        }
      })
      // this.topAverage = data.slice(3, averageLen + 2); // 上半圈 数据
      // this.bottomAverage = data.slice(averageLen + 2); // 下半圈 数据
      console.log(this.bottomAverage)
      this.totalAmount = data.reduce((aggregated, cur) => aggregated + cur.amount, 0)
      console.log(this.totalAmount)
    },
    // 轮询
    countDown() {
      const interval = window.setInterval(() => {
        this.getSalesRankList()
      }, 1 * 60 * 60 * 1000)
    },
    amountFormat
  }
}
</script>

<style rel="stylesheet/scss" lang="scss" scope>

.ft38 {
  font-size: 38px!important;
}

.ft44 {
  font-size: 44px!important;
}

.ft50 {
  font-size: 50px!important;
}

h3 {
  margin: 0;
  padding: 0;
}

.heroesRank {
  .el-header {
    padding: 0 10vh;
  }
}
.topHeader {
  height: 20vh;
}
.bodyBeautiful {
  background: url("../../assets/rankImage/background.jpg") 100% 100%;
  background-size: 100% 100%;
  height: 100vh;
}
.grid-content-topheader {
  height: 100%;
  b {
    font-size: 50px;
    color: #f1917e;
    letter-spacing: 10px;
  }
}
.text-center {
  text-align: center;
}
.text-right {
  text-align: right;
}
.herotable thead {
  background: url("../../assets/rankImage/tableHeader.png");
  background-size: 100%;
}
.herotable thead tr {
  background-color: transparent;
}
.avatarImg {
  border-radius: 100%;
}
.topSecondContainer .avatarImg {
  border: 14px solid #dfdede;
  width: 260px;
}
.topFirstContainer .avatarImg {
  border: 14px solid #f7de63;
  width: 300px;
}
.topThirdContainer .avatarImg {
  border: 14px solid #f2a670;
  width: 260px;
}
.topFirstContainer .topContainerMoney {
  padding: 10px 0 0 0;
}
.herotabelBackground {
  background: #ffffffed;
  position: absolute;
  height: 28vh;
  margin-top: -5vh;
  padding: 1vh 0 1vh 0;
  width: 99vw;
  overflow-y: auto;
  z-index: 1;
}
.infoRank {
  align-self: flex-start;
  img {
    width: 150px;
  }
}
.infoAvatar {
  position: relative;
}
.crown {
  position: absolute;
  width: 80px;
  margin-left: -100px;
  margin-top: -32px;
}
.infoName {
  font-size: 34px;
  color: white;
  font-weight: bold;
  align-self: flex-end;
  margin-top: 10px;
}

.topContainerMoney {
  color: rgba(255,255,255,.9);
  p {
    margin: 0;
    line-height: 1.5;
  }
  p:nth-child(1) {
    font-size: 26px;
    // text-shadow: 7px 6px 3px #000000b0;
  }
  div:nth-child(2) {
    font-size: 34px;
    font-weight: bold;
    // text-shadow: 5px 4px 2px #0000003d;
  }
  .append {
    position: absolute;
    margin: 0 0 0 400px;
  }
}
.arrow {
  width: 30px;
}
.rankmove {
  font-size: 25px;
  text-shadow: 0 0 0 transparent;
}
.upcolor {
  color: #e13535;
}
.downcolor {
  color: #bac778;
}
.balancecolor {
  color: #b5b4b4;
}
.topFirstContainer {
  margin-top: -70px;
}

.topContainerInfo {
  position: relative;
}

.special-position {
  position: absolute;
  left: -26px;
  // &:nth-child(2) {
  //   left: calc(66.66%+72px);
  // }
};

.totalInfo {
  font-size: 44px;
  color: #fff;
}

.text-shadow {
  // text-shadow: 1px 1px 1px pink;/*添加字体文字的阴影*/
}

.herotable .el-table__header-wrapper {
  height: 60px;
  .el-table__header {
    position: fixed;
    z-index: 3;
    overflow-y: auto;
  }
}

.rgba-color-text {
  color: rgba(255,255,255,.9);
}

.table-container-box {
  height: 26vh;
  overflow: auto;
}
</style>
<style>
.herotable .cell {
  font-size:24px;
  line-height: 1.4;
}
.herotable {
  font-size: 30px;
}
.herotable img {
  width: 20px;
}

.text-align-center {
  text-align: center;
}

.line-height-12 {
  line-height: 1.2;
};

</style>

