<template>
    <el-row style="height:100%;">
        <el-col :span="20">
            <el-tabs class="erpOriginalDetail" style="margin:10px 0 0 0">
                <el-tab-pane label="货品列表">
                    <ListGoods :tid="tid"/>
                </el-tab-pane>
                <el-tab-pane label="优惠明细">
                    <Preferential  :tid="tid"/> 
                   
                </el-tab-pane>
                <el-tab-pane label="处理单">
                    <ProcessingSheet :tid="tid" />
                </el-tab-pane>
            </el-tabs>
        </el-col>
        <el-col :span="4" style="height:100%;">
            <div class="rightTab">
                <p>
                   <span class="title">买家留言：</span>
                   <span class="con">{{buyer_message}}</span>
                </p>
                <p style="margin-top:20px;">
                   <span class="title">客服备注：</span>
                   <span class="con">{{remark}}</span>
                </p>
            </div>    
        </el-col>
    </el-row>
</template>
<script>
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
// import ListGoods from './ListGoods';
// import Preferential from './Preferential';
// import ProcessingSheet from './ProcessingSheet';
import Developing from "@/components/Developing";
export default {
    name:'erpOriginalDetail',
    // components: { ListGoods, Preferential, ProcessingSheet, Developing },
    props: {
      tid:{
        type:String
      }, // tid
      buyer_message:{
          type:String, 
      }, // 买家备注
      remark:{
          type:String
      }, // 客服备注   
    },
    data(){
        return {
        }
    }
    
}
</script>

<style>
.erpOriginalDetail .el-tabs__header{
    margin:0;
}
.tablestyle .headerstyle {
  padding: 0;
}
.tablestyle .headerstyle .caret-wrapper {
  height: 20px;
}
.tablestyle .sort-caret {
  border: solid 4px transparent;
}
.tablestyle .sort-caret.ascending {
  top: -2px;
}
.tablestyle .sort-caret.descending {
  bottom: 2px;
}
.tablestyle th,
.el-table--mini td {
  padding: 2px 0;
}
.rightTab{
    width:100%;
    height:100%;
    border:1px solid #ccc;
    padding:10px;
    overflow: auto;
}
.rightTab p{
    margin:0;
}
.rightTab p .title{
    font-weight:700;
}
.rightTab p .con{
    font-size:14px;
    line-height:20px;
}
</style>