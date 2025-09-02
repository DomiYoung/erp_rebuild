// 推广详情概览页面
<template>
  <div class="whitebg pd10" v-loading="detailLoading">
    <el-row :gutter="20">
      <el-col :span="9">
        <el-card shadow="never" class="topcard">
          <div class="flex_between_start flex_column topcard_item">
            <div style="width:100%;">
              <el-row>
                <el-col :span="12" class="bold fz-ll">{{baseInfo.project_name}}</el-col>
                <el-col :span="12" class="fz-m mg_0" style="text-align:right;line-height: 20px;">
                  {{parseTime(baseInfo.promote_time,"{m}月{d}日")}}-{{parseTime(baseInfo.promote_time_end,"{m}月{d}日")}}
                </el-col>
              </el-row>
              <el-row style="margin-top: 30px;">
                <el-col :span="24">
                  <span class="fz-m" style="line-height:1.5;">
                    {{baseInfo.remark}}
                  </span>
                </el-col>
              </el-row>
            </div> 
            <div class="flex_between_center w100">
              <div>
                <el-button v-if="baseInfo.attach" icon="el-icon-document" @click="toAttach(baseCDNUrl+baseInfo.attach)" size="mini" class="flex_center_center">查看方案附件
                </el-button>
              </div>
              <el-button type="text" @click="isUnfoldDes?isUnfoldDes=false:isUnfoldDes=true">{{commenttotal+'条回复'}}</el-button>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="15">
        <div class="topcardCost">
          <div class="costTitle">
            <div class="clsInlineBlock ct1">
              <span class="bold fz-ll">总花费：{{amountFormat(baseInfo.cost)}}</span>
            </div>
            <div class="clsInlineBlock ct2">
              <span class="bold fz-ll">总推广数：{{baseInfo.promote_count}}条</span>  
            </div>
          </div>
          <div class="costcon">
          <el-table
            :data="goodsList"
            :height="180"
            :header-cell-style="{background:'#fff'}"
            style="width: 100%">
            <el-table-column
                prop="product_name"
                label="商品"
                align="left"
                width="220"
                >
                <template slot-scope="scope">
                    <span>{{scope.row.product_name}}</span>
                </template>
            </el-table-column>
            <el-table-column
                prop="product_promote_count"
                label="推广数"
                align="center"
                >
                <template slot-scope="scope">
                    <span>{{scope.row.product_promote_count}}条</span>
                </template>
            </el-table-column>
            <el-table-column
                prop="product_cost"
                label="花费"
                align="center"
                >
                <template slot-scope="scope">
                    <span>￥{{amountFormat(scope.row.product_cost)}}</span>
                </template>
            </el-table-column>
            <el-table-column
                prop="product_typeTwo_cost"
                label="硬广"
                align="center"
                >
                <template slot-scope="scope">
                  <span style="margin-right:10px;">{{scope.row.promote_typeTwo_count}}条</span>
                  <span>￥{{amountFormat(scope.row.promote_typeTwo_count)}}</span>
                </template>
            </el-table-column>
            <el-table-column
                prop="product_typeOne_cost"
                label="软广"
                align="center"
                >
                <template slot-scope="scope">
                  <span style="margin-right:10px;">{{scope.row.promote_typeOne_count}}条</span>
                  <span>￥{{amountFormat(scope.row.product_typeOne_cost)}}</span>
                </template>
            </el-table-column>
          </el-table>
          </div>
        </div>
      </el-col>
    </el-row>
    <!-- 方案节奏 -->
    <div class="programRhythm" :style="{height:height-80+'px'}">
      <div v-loading="programLoading" id="programRhythm" :style="{height:height-200+'px',width:'100%'}"></div>
    </div> 
    <!-- 回复模态框 -->
    <el-dialog
      title="评论"
      :visible.sync="isUnfoldDes"
      :append-to-body="true"
      :modal-append-to-body="false"
      width="800"
      >
      <el-row class="topcard_goodList">
        <el-col :span="24" class="comment w100">
          <div class="comment_header">
            <div class="comment_title fz-m">{{commenttotal}}条回复</div>
          </div>
          <div class="comment_body" v-loading="commentsLoading">
            <div class="comment_list">
              <div class="comment_item  fz-m " v-for="(item,index) in commentlist" :key="index">
                <div class="flex_between_end">
                  <div>
                    <span>{{item.send_user_name}}</span>
                    <span class="color7f" v-if="item.receive_user_name">回复</span>
                    <span v-if="item.receive_user_name">{{item.receive_user_name }}</span>
                    <span>:{{item.comment_content}}
                    </span>
                  </div>
                  <div style="width:50px" class="flex_start_end">
                    <span class="bluepre fz-m cp" @click="changeShowInput(item)">回复</span>
                  </div>
                </div>
                <div v-if="item.isShowInput" class="flex_between_center ">
                  <el-input type="text" :placeholder="'回复'+item.send_user_name" v-trim v-model="item.answer"></el-input>
                  <el-button :disabled="!item.answer" type="primary" @click="submitComment('child',item,item.comment_id)">回复</el-button>
                </div>
                <template v-for="(a,b) in item.comment_detail">
                  <div class="flex_between_end mg_0_10">
                    <div>
                      <span>{{a.send_user_name}}</span>
                      <span class="color7f" v-if="a.receive_user_name">回复</span>
                      <span v-if="a.receive_user_name">{{a.receive_user_name }}</span>
                      <span>:{{a.comment_content}}
                      </span>
                    </div>
                    <div style="width:50px" class="flex_start_end">
                      <span class="bluepre fz-m cp" @click="changeShowInput(a)">回复</span>
                    </div>
                  </div>
                  <div v-if="a.isShowInput" class="flex_between_center ">
                    <el-input type="text" :placeholder="'回复'+a.send_user_name" v-trim v-model="a.answer"></el-input>
                    <el-button :disabled="!a.answer" type="primary" @click="submitComment('child',a,item.comment_id)">回复</el-button>
                  </div>
                </template>
              </div>
            </div>

          </div>
          <div class="flex_center_center" style="border-top: .5px solid #ddd;border-bottom: .5px solid #ddd;">
            <pagination v-show="commenttotal>0" :total="commenttotal" :background="false" :small="true" layout="prev, pager, next" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getComments" /> </div>
          <div class="comment_footer flex_between_center pd10">
            <el-input type="text" v-trim v-model="answer" placeholder="回复方案"></el-input>
            <el-button :disabled="!answer" type="primary" @click="submitComment('parent')">回复</el-button>
          </div>
        </el-col>
      </el-row>
    </el-dialog>
  </div>

</template>

<script>
import Apis from "@/api/mediaPromotion/promotionSchemeList";
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import echarts from "echarts";
export default {
  name: "PromotionCheckListForDetail",
  props: {
    id: {
      type: Number
    },
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  components: { Pagination },
  data() {
    return {
      goodsList: [],
      baseInfo: {},
      record_day_list: [],
      timeLineList: [],
      isUnfold: false,
      isUnfoldDes: false,
      listQuery: {
        page_size: 10,
        page_no: 1,
      },
      commentlist: [],
      commenttotal: 0,
      commentsLoading:false,
      answer: "", //评论
      baseCDNUrl:process.env.BASE_CDN_API,
      detailLoading: true,
      programLoading:false, // 方案节奏
      myChart:null,
    };
  },
  mounted() {
    this.getDetailInfo();
    this.getComments();  
  },
  created() {
    
  },
  methods: {
    // 获取详情
    getDetailInfo() {
      // 获取详情
      this.detailLoading = true;
      Apis.GetProjectSummaryInfo({ project_id: this.id }).then(response => {
        this.detailLoading = false;
        if (response.data.res_status_code == 0) {
          this.goodsList = response.data.res_content.product_list;
          this.baseInfo = response.data.res_content;
          this.record_day_list = response.data.res_content.record_day_list;
          this.getRender();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getComments() {
      this.commentsLoading = true;
      // 获取评论
      Apis.GetPromoteComment({
        ...this.listQuery,
        project_id: this.id
      }).then(response => {
        this.commentsLoading = false;
        if (response.data.res_status_code == 0) {
          response.data.res_content.data_list.forEach(element => {
            this.$set(element, "isShow", true);
          });
          this.commentlist = response.data.res_content.data_list;
          this.commenttotal = response.data.res_content.total_count;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 点击回复出现输入框
    changeShowInput(item) {
      this.commentlist.forEach(element => {
        this.$set(element, "isShowInput", false);
      });
      this.$set(item, "isShowInput", true);
    },
    // 提交评论
    submitComment(type, item, parent_id) {
      let comment = {};
      // 子级评论
      if (type == "child") {
        comment.comment_content = item.answer;
        comment.receive_user_id = item.send_user_id;
        comment.parent_id = parent_id;
        comment.project_id = this.baseInfo.project_id;
      }
      // 父级评论
      if (type == "parent") {
        comment.project_id = this.baseInfo.project_id;
        comment.comment_content = this.answer;
      }
      Apis.AddPromoteComment(comment).then(response => {
        if (response.data.res_status_code == 0) {
          this.getComments();
          if (type == "parent") {
            this.answer = "";
          }

          if (type == "child") {
            item.answer = "";
          }
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 查看pdf
    toAttach(url) {
      window.open(url);
    },
    parseTime,
    amountFormat,
    //!渲染方案节奏
    getRender(data){
      this.myChart = echarts.init(document.getElementById('programRhythm'));
      let currentData; // 当前数据
      let record_day_list = JSON.parse(JSON.stringify(this.record_day_list));
      // 取出所有得平台
      let legendData = [...new Set(record_day_list.map(item => item.cele_plateform))];
      // 取出数据
      let seriesData = [];
      record_day_list.forEach(item => {
        let color = '';
        switch(item.cele_plateform) {
            case '抖音':
                color = '#170b1a';
                break;
            case '微博':
                color = '#cf2846';
                break;
            case '微信':
                color = '#61ba46';
                break;
            case '小红书':
                color = '#fe0101';
                break;
            case 'B站':
                color = '#1296db';
                break;
            case '秒拍':
                color = '#ffd600';
                break;
            case '美拍':
                color = '#fa6834';
                break;
            case '直播':
                color = '#d89c97';
                break;
            case 'YouTuBe':
                color = '#e2c760';
                break;
            case '线下活动':
                color = '#2dc888';
                break;
            case '淘宝':
                color = '#ff5000';
                break;
            case '快手':
                color = '#ff8000';
                break;
            case '豆瓣':
                color = '#0c7e23';
                break;
            case '知乎':
                color = '#1389';
                break;
            case '社群':
                color = '#138988';
                break;
            default:
                break;
        } 
        let obj = {
          name:item.cele_plateform,
          symbolSize:20,
          type: 'scatter',
          itemStyle:{
            normal:{
              color:color
            }
          },
          data:[
            [
              item.publish_day, // 日期 0
              item.record_cost, // 当前花费 1
              item.plateform_icon, // icon 2
              item.cele_work, // 形式 3
              item.celeb_nickName, // 红人 4
              item.day_total_cost, // 总推广金额 5
              item.product_name_list, // 商品 6
              item.promote_type, // 硬广/软广 7
              item.day_total_count // 当天推广条数 8
            ]
          ]
        };
        seriesData.push(obj);
      })
      let option = {
        title: {
          text: '方案节奏'
        },
        legend: {
          data: legendData,
          formatter: function (name){
            let num = 0;
            record_day_list.forEach(item => {
              if(item.cele_plateform === name){
                num += 1;
              }
            })
            return `${name} ${num}条`
          }
        },
        xAxis: {
          type:'time',
          name:'日期',
          splitLine:{
            show:false,
          }
        },
        yAxis: {
          type:'value',
          name:'推广花费',
          splitLine:{
            show:false,
          }
        },
        tooltip: {
          axisPointer: {
              show: true,
              snap:true,
              type: 'cross',
              axis: 'x', // y轴选项
              lineStyle: {
                  type: 'dashed',
                  width: 1
              }
          },
          trigger: 'axis',
          padding: 10,
          backgroundColor: '#fff',
          borderColor: '#eee',
          borderWidth: 1,
          formatter: function (obj){
            if (!currentData) return;
            let htmlF = '';
            let htmlt1 = `<div style="color:#000;min-width:280px;font-size:12px;">
                  <div style="display:flex;border-bottom:1px solid #eee;padding:5px 0;justify-content:space-between;">
                    <span>当日总推广数：<strong>${currentData[8]}</strong>条</span>
                    <span>当日总花费：￥<strong>${amountFormat(currentData[5])}</strong></span>
                  </div>`
            let htmlt2 = `</div>`;
            obj.forEach(item => {
              if (currentData[0] === item.data[0] && currentData[1] === item.data[1]){
                let str = (item.data[6].map(a => `<div>${a}</div>`)).join('');
                htmlF += `
                  <div style="display:flex;align-items: center;padding:10px 0;">
                    <div style="width:50px;height:50px;border-radius:50%;background:#7b82f0;color:#fff;text-align:center;line-height:50px">
                      ${item.data[4].slice(0,2)}
                    </div>
                    <div style="flex:1;margin-left:10px;">
                      <div style="display:flex;justify-content:space-between;">
                        <span>${item.data[4]}</span>
                        <span style="font-size:14px;font-weight:700; margin-left:10px;">￥${amountFormat(item.data[1])}</span>
                      </div>
                      <div>
                        <img style="width:20px;height:20px;vertical-align:middle;" src="${baseCDNUrl}+${item.data[2]}">
                        <span style="vertical-align:middle;">${item.data[3]}—${item.data[7]}</span>
                      </div>
                    </div>
                  </div>
                  <div style="border-bottom:1px solid #eee;">
                    ${str}
                  </div>
                `
              }
            })
            if(htmlF){
              return htmlt1 + htmlF + htmlt2;
            }else{
              return false;
            }
          }  
        },
        series: seriesData
      };
      this.myChart.on('mouseover',function(params){
        currentData = params.data;
      })
      this.myChart.setOption(option,true);
      window.onresize = function(){
        this.myChart.resize();
      }
  }
  },
  watch: {
    id(newValue, oldValue) {
      this.getDetailInfo();
      this.getComments();
    },
  }
};
</script>

<style scoped lang="scss">
.promotionTitle {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.5;
}
.serial {
  border: 1px solid #9e9c9c;
  border-radius: 100%;
  width: 20px;
  height: 20px;
  display: inline-block;
  text-align: center;
}
.good_item {
  margin: 5px 0 0 0;
}
.redCard {
  width: 250px;
  margin: 0 0 0 10px;
}
.redCard >>> .el-card__body {
  padding: 5px;
}
.plateform_icon {
  width: 15px;
  margin: 0 0 0 -15px;
}
.card_box {
  display: flex;
  justify-content: flex-start;
  flex-wrap: wrap;
  flex-direction: column;
  max-height: 600px;
  align-content: start;
}
.topcard {
  height: 280px;
  width:100%;
  position: relative;
  z-index: 1;
}
.topcardCost{
  height: 280px;
  width:100%;
  border: 1px solid #EBEEF5;
}
.topcard p {
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  word-break: break-all;
}
.topcard_item {
  height: 240px;
}
.comment {
  border: 1px solid #d7d7d7;
}
.comment_header {
  background: rgba(242, 242, 242, 1);
  padding: 10px 10px;
}
.comment_body {
  padding: 10px;
  height: 330px;
  line-height: 1.5;
}
.avatar {
  background: #688cf5;
}
/* 新样式 */
.costTitle{
  padding:20px 30px;
  background:#f2f2f2;
  .ct1{
    .boxleft{
      display: inline-block;
      width:12px;
      height:12px;
      background: #d46c4a;
      margin-right:5px;
    }
  }
  .ct2{
    margin-left:40px;
    .boxright{
      display: inline-block;
      width:12px;
      height:12px;
      background:#4e71bc;
      margin-right:5px;
    }
  }
}
.costcon{
  font-size:12px;
  padding:20px 20px 0 20px;
  height:220px;
}
.clsInlineBlock{
  display: inline-block;
}
.programRhythm{
  width:100%;
  background: #fff;
  padding:20px;
}
</style>
