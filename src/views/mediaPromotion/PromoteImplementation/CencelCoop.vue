<template>
    <!-- 取消合作 -->
    <el-drawer title="取消合作" :visible.sync="drawer" size="45%" direction="rtl" :before-close="handleClose">
      <!-- 头部 -->
      <div class="thead">
        <div class="t1 plr10 tc">红人</div>
        <div class="t2 plr10">
          <div class="t2_l">方案名</div>
          <div class="t2_r">商品</div>
        </div>
        <div class="t3 plr10">
          <div><span class="red94">*</span>取消原因</div>
        </div>
      </div>
      <!-- 内容 -->
      <div class="box">
        <div class="package" v-for="item in newArrList" :key="item.package_id">
          <div class="c1 plr10">
            <RedHead :name="item.celeb_nickname" :type="item.celeb_type" :typeName="item.celeb_type_name"></RedHead>
          </div>
          <div class="c2 plr10">
            <div class="worklog" v-for="(b,bi) in item.work_list" :key="bi">
              <div class="worklog_l">{{b.project_name}}</div>
              <div class="worklog_r">
                <span v-for="(c,ic) in b.product" :key="ic">
                    {{c.goods_name}} <span v-if="ic !== b.product.length - 1">&nbsp;|&nbsp;</span>
                </span>
              </div>
            </div>
          </div>
          <div class="c3 plr10">
            <div style="width:100%;">
              <el-input style="width:100%;" type="textarea" v-trim v-model="item.cancel_reason" :rows="3"></el-input>
            </div>  
          </div>
        </div>
      </div>
      <div class="btn allmeadia">
          <el-button v-waves class="filter-item" type="primary" @click="handleSure">确认</el-button>
          <el-button v-waves class="filter-item" @click="drawer=false">取消</el-button>
      </div>
    </el-drawer>
</template>

<script>
import "@/styles/mediaPromotion/index.css";
import Api from "@/api/mediaPromotion/promoteImplementation"
import waves from "@/directive/waves"; // Waves directive
import RedHead from "../components/RedHead";
export default {
  name: "Revised",
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
    arrList:{
      type:Array,
      default:() => {
        return []
      }
    }
  },
  components: {
    RedHead
  },
  created() {},
  data() {
    return {
      drawer: false,
      newArrList:[]
    };
  },
  methods: {
    // 关闭之前
    handleClose() {
      this.drawer = false;
    },
    // 打开
    handleOpen() {
      this.drawer = true;
    },
    // 确认
    handleSure() {
      // 获取是否填写所有的原因
      let list = JSON.parse(JSON.stringify(this.newArrList));
      let flag = list.every(item => {
        return item.cancel_reason;
      })
      if(!flag){
        return this.$message({
          type:'error',
          message:'取消原因为必填项'
        })
      }
      this.$confirm('确认取消合作', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
          beforeClose:(action, instance, done) => {
            if(action === 'confirm'){
                instance.confirmButtonLoading = true;
                instance.confirmButtonText = '执行中...';
                Api.CancelExecute({
                    package_list:list
                }).then(res => {
                    if(res.data.res_status_code == 0){
                        this.$message({
                            type:'success',
                            message:'取消成功'
                        })
                        this.drawer = false; 
                        // 刷新列表
                        this.$emit('handleEmitList');
                    }else{
                        this.$message({
                            type:'error',
                            message:res.data.res_message
                        })
                    }
                    done();
                    instance.confirmButtonLoading = false;
                })
            }else{
                done();
            }
        }
      }).then(() => {
          
      }).catch(() => {
          this.$message({
              type: 'info',
              message: '已取消'
          });          
      });
    },
    //获取相同的行数
  },
  watch: {
    arrList:{
        handler:function(newValue, oldValue){
            this.newArrList = JSON.parse(JSON.stringify(newValue))
        },
        deep: true
    }
  }
};
</script>
<style lang="scss" scoped>
.yellow3c {
  color:#e6a23c;
}
.red94 {
  color:#f56c6c; 
}
.tc{
  text-align: center;
}
.plr10{
  padding:0 10px;
}
.thead{
  display: flex;
  align-items: center;
  font-size:12px;
  color:#606266;
  height:50px;
  line-height: 50px;
  background: #f2f2f2;
  font-weight: 700;
  .t1{
    flex:2;
  }
  .t2{
    flex:4;
    display: flex;
    .t2_l{
      flex:1;
    }
    .t2_r{
      flex:1;
    }
  }
  .t3{
    flex:3;
  }
}
.box{
  font-size:12px;
  color:#606266;
  .package{
    display: flex;
    align-items: stretch;
    border:1px solid #eee;
    .c1{
      flex:2;
      display: flex;
      justify-content: center;
    }
    .c2{
      border-left: 1px solid #eee;
      flex:4;
      .worklog{
        display: flex;
        align-items: center;
        min-height:70px;
        border-bottom:1px solid #eee;
        &:last-child{
          border-bottom:none;
        }
        .worklog_l{
          flex:1;
          line-height: 1.5;
        }
        .worklog_r{
          flex:1;
          line-height: 1.5;
        }
      }
    }
    .c3{
      flex:3;
      border-left: 1px solid #eee;
      display: flex;
      align-items: center;
    }
  }
}
</style>

