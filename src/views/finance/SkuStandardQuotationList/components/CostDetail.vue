<!--
 * @Author: etong
 * @Date: 2023-11-27 14:39:17
 * @LastEditTime: 2024-07-25 14:59:32
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @Description: 点击标准成本 查看明细
 * @FilePath: \oak\src\views\finance\SkuStandardQuotationList\components\CostDetail.vue
 * Think first, Program later
-->
<template>
  <div v-loading="detailLoading" class="body" style="max-height:750px;overflow:auto">
    <el-card>
      <el-row>
        <CommonTable
          v-loading="detailListLoading"
          :list="sourceData.productStandardQuotationPrice"
          :total="0"
          :table-key="'1'"
          :table-class-name="tableClassName"
          field-conf-method="GetProductStandardPriceDetailCostList"
        />
        <el-collapse v-model="activeNames" class="production_collapse">
          <el-collapse-item v-if="sourceData.processCostDetail && sourceData.processCostDetail.length>0" :name="3">
            <template slot="title">
              <div class="w100 title">
                <div class="colord9">#加工成本</div>
              </div>
            </template>
            <CommonTable
              v-loading="detailListLoading"
              :list="sourceData.processCostDetail"
              :total="0"
              :table-key="'4'"
              :table-class-name="tableClassName"
              field-conf-method="GetProductStandardPriceProcessCostList"
            />
          </el-collapse-item>
          <el-collapse-item v-if="sourceData.packingCostDetail && sourceData.packingCostDetail.length>0" :name="1">
            <template slot="title">
              <div class="w100 title">
                <div class="colord9">#包材成本</div>
              </div>
            </template>
            <CommonTable
              v-loading="detailListLoading"
              :list="sourceData.packingCostDetail"
              :total="0"
              :table-key="'2'"
              :table-class-name="tableClassName"
              field-conf-method="GetProductStandardPricePackingCostList"
            />
          </el-collapse-item>
          <el-collapse-item v-if="sourceData.innerCostDetail && sourceData.innerCostDetail.length>0" :name="2">
            <template slot="title">
              <div class="w100 title">
                <div class="colord9">#内料成本</div>
              </div>
            </template>
            <CommonTable
              v-loading="detailListLoading"
              :list="sourceData.innerCostDetail"
              :total="0"
              :table-key="'3'"
              :table-class-name="tableClassName"
              field-conf-method="GetProductStandardPriceInnerCostList"
            />
          </el-collapse-item>
          <el-collapse-item v-if="sourceData.productCostDetail && sourceData.productCostDetail.length>0" :name="4">
            <template slot="title">
              <div class="w100 title">
                <div class="colord9">#单品成本</div>
              </div>
            </template>
            <CommonTable
              v-loading="detailListLoading"
              :list="sourceData.productCostDetail"
              :total="0"
              :table-key="'product_cost_detail'"
              :table-class-name="tableClassName"
              field-conf-method="GetProductStandardPriceSignCostList"
            >
              <template slot="price" slot-scope="slotProps">
                <el-link
                  v-if="showLink(slotProps.row)"
                  :key="'price_'+slotProps.$index"
                  type="primary"
                  style="link-style"
                  @click.native.prevent="lookCostDetails({row:slotProps.row, type:2})">
                  {{ slotProps.row['price'] || '' }}
                </el-link>
                <span v-else>
                  {{ slotProps.row['price'] || '' }}
                </span>
              </template>
            </CommonTable>
          </el-collapse-item>
          <el-collapse-item v-for="(item,innerDetailI) in sourceData.innerMaterialCostDetail" :key="innerDetailI" :name="innerDetailI+4" >
            <template slot="title">
              <div class="w100 title">
                <div>
                  <span class="colord9">#半成品</span>
                  <span class="mg_0_10">
                    <span>{{ item.goods_name }}</span>
                  </span>
                  <span>BOM编号：</span>
                  <span>{{ item.bom_code }}({{ item.version_no }})</span>
                </div>
              </div>
            </template>
            <CommonTable
              v-loading="detailListLoading"
              :list="item.detail"
              :total="0"
              :table-key="'5'"
              :table-class-name="tableClassName"
              field-conf-method="GetProductStandardPriceInnerDetailCostList"
            />
          </el-collapse-item>

        </el-collapse>
      </el-row>
    </el-card>
    <!-- 成本详情 -->
    <!-- <Recombination
      ref="detailRecombination"
      :title="'成本详情'"
      :icon-flag="false"
      top="2vh"
      width="1400"
      @handleBeforeClose="handleBeforeClose">
      <div slot="body">
        <transition
          name="animated"
          enter-active-class="animated fadeInLeft"
          leave-active-class="animated fadeOutRight">
          <CostDetail
            v-if="detailDialogVisible"
            :obj-data="costSourceData"
          />
        </transition>
      </div>
    </Recombination> -->
  </div>
</template>
<script>
import { GetDetail } from '@/api/finance/skuStandardQuotation.js'
import waves from '@/directive/waves'
import CommonTable from '@/components/CommonTable'
import Recombination from '@/components/Recombination'
export default {
  name: 'CostDetail',
  components: {
    CommonTable,
    Recombination
  },
  directives: {
    waves
  },
  props: {
    objData: {
      type: Object,
      default: () => ({})
    },

    // 是否需要接口获取数据源
    noGetSourceData: {
      type: Boolean,
      default: false
    },

    // 列表查询条件
    listQuery: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      detailDialogVisible: false,
      detailLoading: false,
      detailListLoading: false,
      sourceData: {},
      costSourceData: {},
      tableClassName: 'tableStyle2'
    }
  },
  computed: {
    // 添加计算属性
    activeNames() {
      return Array.from({ length: 4 }, (_, i) => i + 1)
    }
  },

  mounted() {
    if (this.noGetSourceData) {
      this.sourceData = this.objData
    } else {
      this.getDetail()
    }
  },
  methods: {
    /**
     * @description: 获取详情
     * @return {*}
     */
    getDetail() {
      this.detailLoading = true
      this.detailListLoading = true
      const { id } = this.objData
      const { is_tax } = this.listQuery
      GetDetail({ id, is_tax }).then(res => {
        if (res.data.res_status_code === '0') {
          this.sourceData = res.data.res_content
        } else {
          this.$message.error(res.data.res_message)
        }
      }).finally(() => {
        this.detailLoading = false
        this.detailListLoading = false
      })
    },

    /**
     * @description: 查看当前行标准成本对应的成本详情
     *
     * @return {*}
     */
    // lookCostDetails(data) {
    //   const { row, type } = data
    //   this.$refs['detailRecombination'] && this.$refs['detailRecombination'].handleOpenDialog()
    //   this.detailDialogVisible = true
    //   this.sourceData = { ...row }
    // },

    /**
     * @description: 是否展示可以点击的明细
     * @param {*} row
     * @return {*}
     */
    showLink(row) {
      // 假设 row 是组件的数据属性
      return false && row['goods_data_status'] === 0 && row['bom_id'] > 0
    }

    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    // handleBeforeClose() {
    //   this.detailDialogVisible = false
    // }
  }
}
</script>
