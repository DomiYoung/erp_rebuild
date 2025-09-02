<template>
  <div class="flexboxContainer">
    <el-form v-loading="detailloading" ref="ruleForm" :model="formdata" class="rule-form pd0_10" label-width="110px" label-position="right">
      <el-row>
        <el-col :span="12">
          <el-form-item label="结算对象">
            <span >
              {{ formdata.request_type_name }}
            </span>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item v-if="formdata.request_type === 2" label="店铺" >
            <span class="fz-m color444 spanLh">
              <span v-if="formdata.shop_type === 1"> 全部</span>
              <span v-if="formdata.shop_type === 2"> 部分({{ formdata.list_shop_name?formdata.list_shop_name.toString():'' }})</span>
            </span>
          </el-form-item>
          <el-form-item v-if="formdata.request_type === 3" label="规则名称">
            <span class="fz-m color444 spanLh">
              {{ formdata.rule_name }}
            </span>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="始发仓库">
            <span class="fz-m color444 spanLh">
              {{ formdata.warehouse_name }}
            </span>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="承运商">
            <span class="fz-m color444 spanLh">
              {{ formdata.logistics_name }}
              <el-tag v-if="formdata.logistics_type === 0" type="success">快递</el-tag>
              <el-tag v-if="formdata.logistics_type === 1" >物流</el-tag>
            </span>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="生效时间">
            <span class="fz-m color444 spanLh">
              {{ formdata.active_date }}
            </span>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="计算模式">
            <span class="fz-m color444 spanLh">{{ formdata.calculate_order_freight_type_name }}</span>
            <el-tooltip placement="bottom-end">
              <div slot="content">
                续重区间叠加计费：续重重量各区间叠加计算；<br/>
                续重区间单独计费：续重重量落在哪个区间使用哪个区间的续重价格计算<br/>
                例：首重1kg，首重价格1元；续重范围1-3kg，续重价格2；续重3-5kg，<br/>
                续重价格3。发货重量：4kg<br/>
                续重区间叠加计费：1+（3-1）*2+（4-3）*3=8<br/>
                续重区间单独计费：1+（4-1）*3=10<br/>
              </div>
              <i class="el-icon-info" style="font-size:20px;"></i>
            </el-tooltip>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="附件">
            <UploadFile :files="formdata.list_upload_file" :max-files="1" :disabled="true" :is-allow="false" :version="2" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="派样单">
            <span class="fz-m color444 spanLh">
              {{ formdata.is_sample_order_name }}
            </span>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="24">
          <el-table
            :data="formdata.list_basic_rate"
            border
            style="width: 100%">
            <el-table-column prop="date" label="目的地" align="center">
              <template slot-scope="scope">
                <span v-for="(item,index) in scope.row.list_destination" :key="index">
                  <span>{{ item.province }}{{ item.city }}&nbsp;</span>
                </span>
              </template>
            </el-table-column>
            <el-table-column prop="date" label="首重" align="center" width="230">
              <template slot-scope="scope">
                <div v-for="(item,index) in scope.row.firstWeight" :key="index" class="row_flex">
                  <span>{{ item.min_weight }}-{{ item.max_weight }}</span>
                  <span>{{ item.price }}</span>
                </div>
              </template>
            </el-table-column>
            <el-table-column prop="date" label="续重" align="center">
              <template slot-scope="scope">
                <div v-for="(item,index) in scope.row.addWeight" :key="index" class="row_flex">
                  <span>{{ item.min_weight }}-{{ item.max_weight }}</span>
                  <span>{{ item.price }}</span>
                  <span>{{ handleTranslate(item.unit) }}</span>
                </div>
              </template>
            </el-table-column>
            <el-table-column v-if="showStartPrice" prop="date" label="起步价" align="center" width="100">
              <template slot-scope="scope">
                {{ scope.row.start_freight }}
              </template>
            </el-table-column>
          </el-table>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>
<script>
import waves from '@/directive/waves' // Waves directive
import UploadFile from '@/components/UploadFile'
import { GetBaseDataByCodetype } from '@/api/common'
import {
  SubmitForApproval
} from '@/api/repertory/FreightApprovalTableList'
export default {
  name: 'OrderDetailInfo',
  components: {
    UploadFile
  },
  directives: {
    waves
  },
  props: {
    objData: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      detailloading: false,
      formdata: {},
      unitList: [],
      flag: 0,
      showStartPrice: false
    }
  },
  computed: {},
  watch: {
    objData: {
      handler: function(newValue, oldValue) {
        const { id } = newValue
        if (id) {
          const list = newValue
          list.destination = list.province + list.city // 只显示一个目的地
          this.flag = 0
          list.list_basic_rate.forEach((item) => {
            if (item.start_freight) {
              this.flag = 1
            }
            item.firstWeight = []
            item.addWeight = []
            item.list_logistics_price_detail.forEach((el) => {
              if (el.config_type === 0) {
                item.firstWeight.push(el)
              } else {
                item.addWeight.push(el)
              }
            })
          })
          // 判断是否有起步价
          if (this.flag === 1) {
            this.showStartPrice = true
          } else {
            this.showStartPrice = false
          }

          this.formdata = Object.assign({}, list)
        }
      },
      deep: true,
      immediate: true
    }
  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.getInfo()
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {

  },
  destroyed() {},
  methods: {
    getInfo() {
      GetBaseDataByCodetype({ codetype: 'oak_logistics_unit' }).then(res => {
        if (res.data.res_status_code === '0') {
          this.unitList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleTranslate(val) {
      const arr = this.unitList
      for (let i = 0; i < arr.length; i++) {
        if (+arr[i].value === val) {
          return arr[i].name
        }
      }
    },
    // /**
    //  * @description: 提交审核
    //  * @param {type}
    //  * @return {type}
    //  */
    handleSubmitCustomerCheck(row, modular_key) {
      this.$confirm('是否提交审核?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            this.cancelAuditLoading = true
            SubmitForApproval({
              business_id: row.id,
              modular_key: modular_key
            }).then(res => {
              done()
              if (+res.data.res_status_code === 0) {
                this.$message({
                  type: 'success',
                  message: '提交成功！'
                })
                this.$emit('handleFreshThat', this.activeTableRow)
                this.$emit('handleFreshCCFlow')
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
              instance.confirmButtonLoading = false
            })
          } else {
            done()
          }
        }
      })
        .catch(() => {
        })
    }

  } // 生命周期 - 销毁完成
}
</script>
<style lang='scss' scoped>
.flexboxContainer {
  min-height: 66vh;
  display: flex;
  flex-direction: column;
  .rule-form {
    margin-top:15px;
    flex: 1;
  }
}
.row_flex{
  display: flex;
  justify-content:space-evenly;

}
.row_flex span{
  flex: 1;
}
</style>

