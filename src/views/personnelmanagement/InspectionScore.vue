<template>
  <div class="app-container">
    <div class="filter-container">
      <el-date-picker type="month" placeholder='选择月份' v-trim v-model='listQuery.month' @change="getList" value-format="yyyy-MM" class="filter-item" style="width: 200px;"></el-date-picker>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="getList">搜索</el-button>
    </div>
    <div class="filter-container">
      <el-collapse v-trim v-model="activeNames" accordion>
        <el-collapse-item v-if="checkPermission(['admin','developer','purchase'])||(checkPermission(['purchase-manager'])&&userinfo.team!=='purchase_manager_common')" title="采购组" :name="131">
           <template slot="title">
            <div class="flex_between_center w100 fz-m bold">
              <span>采购组</span>
            </div>
          </template>
          <BuyingScore :listQuery="listQuery" />
        </el-collapse-item>

        <el-collapse-item v-for="(item,index) in list" :key="index" :name="item.assess_user">
          <template slot="title">
            <div class="flex_between_center w100 fz-m bold">
              <span>{{item.team_name}}</span>
            </div>
          </template>
          <div :gutter="10" v-loading="loading" class="mg_5">
            <div>
              <el-button v-waves type="primary" icon="el-icon-edit" size="mini" @click="handleEdit(index)">编辑</el-button>
              <el-button v-waves type="primary" icon="el-icon-edit" size="mini" v-if="(userinfo.team!=='purchase_manager_cross')" @click="handleSave(index)">审核</el-button>
              <el-button v-waves type="primary" icon="el-icon-edit" size="mini" v-if="(userinfo.team=='purchase_manager_cross')" @click="handleSave(index)">保存</el-button>
            </div>
            <div>
              <div v-if="item.team=='purchase_manager_cross'" class="score_table">
                <el-row :gutter="20">
                  <el-col :span="16">
                    <el-row>
                      <el-col :span="3">
                        <div class="header border">考核内容</div>
                      </el-col>
                      <el-col :span="12">
                        <div class="header border">绩效明细</div>
                      </el-col>
                      <el-col :span="3">
                        <div class="header border">实际完成</div>
                      </el-col>
                      <el-col :span="6">
                        <div class="header border">实际得分</div>
                      </el-col>
                    </el-row>

                    <el-row type="flex">
                      <el-col :span="3" class="flex_column_start">
                        <div class=" border flex_center_center fg">新开发产品数</div>
                      </el-col>
                      <el-col :span="6" class="flex_column_start">
                        <div class="header border">日本台湾-新开发产品数</div>
                        <div class="content border flex_center_center fg">{{item.new_product_result.japan_count}}</div>
                        <div class="header border">韩泰美-新开发产品数</div>
                        <div class="content border flex_center_center fg">{{item.new_product_result.korea_count}}</div>
                      </el-col>
                      <el-col :span="6" class="flex_column_start">
                        <div class="header border">欧洲澳洲-新开发产品数</div>
                        <div class="content border flex_center_center fg">{{item.new_product_result.europe_count}}</div>
                        <div class="header border">韩泰美-新开发产品数</div>
                        <div class="content border flex_center_center fg">{{item.new_product_result.common_count}}</div>
                      </el-col>
                      <el-col :span="3" class="flex_column_start">
                        <div class="header border">平均新开发产品数</div>
                        <div class="content border flex_center_center fg">{{item.new_product_result.spec_no_count}}</div>
                      </el-col>
                      <el-col :span="6" class="flex_column_start">
                        <div v-if="item.type=='read'" class="content border flex_center_center fg">{{item.new_product_result.score*100}}%</div>
                        <div v-if="item.type=='edit'" class="content border flex_center_center flex_column fg">
                          <el-input style="width:150px" v-trim v-model='item.new_product_result.score_input' @change="changeScore(index)" :disabled="(checkPermission(['purchase-manager'])&&userinfo.team=='purchase_manager_cross')?true:false" clearable>
                            <template slot="append">%</template>
                          </el-input>
                          <el-input style="width:150px;margin:2px 0 0 0" v-trim v-model='item.new_product_result.remark' :disabled="(checkPermission(['purchase-manager'])&&userinfo.team=='purchase_manager_cross')?true:false" type="textarea"></el-input>
                        </div>
                      </el-col>
                    </el-row>
                    <el-row type="flex">
                      <el-col :span="3" class="flex_column_start">
                        <div class=" border flex_center_center fg">断货产品占比</div>
                      </el-col>
                      <el-col :span="6" class="flex_column_start">
                        <div class="header border">总断货次数</div>
                        <div class="content border flex_center_center fg cp" style="text-decoration: underline;" @click="getDetail(item)">{{item.stock_out_result.stock_out_good_num}}</div>
                      </el-col>
                      <el-col :span="6" class="flex_column_start">
                        <div class="header border">总商品个数</div>
                        <div class="content border flex_center_center fg">{{amountFormat (item.stock_out_result.goods_count,0) }}</div>
                      </el-col>
                      <el-col :span="3" class="flex_column_start">
                        <div class="header border">断货产品占比</div>
                        <div class="content border flex_center_center fg">{{(Number(item.stock_out_result.stock_out_rate)*100).toFixed(2)}}%</div>
                      </el-col>
                      <el-col :span="6" class="flex_column_start">
                        <div v-if="item.type=='read'" class="content border flex_center_center fg">{{item.stock_out_result.score*100}}%</div>
                        <div v-if="item.type=='edit'" class="content border flex_center_center flex_column fg">
                          <el-input style="width:150px" v-trim v-model='item.stock_out_result.score_input' @change="changeScore(index)" :disabled="(checkPermission(['purchase-manager'])&&userinfo.team=='purchase_manager_cross')?true:false" clearable>
                            <template slot="append">%</template>
                          </el-input>
                          <el-input style="width:150px;margin:2px 0 0 0" v-trim v-model='item.stock_out_result.remark' :disabled="(checkPermission(['purchase-manager'])&&userinfo.team=='purchase_manager_cross')?true:false" type="textarea"></el-input>
                        </div>
                      </el-col>
                    </el-row>
                    <el-row type="flex">
                      <el-col :span="3" class="flex_column_start">
                        <div class=" border flex_center_center fg">在库销售比</div>
                      </el-col>
                      <el-col :span="6" class="flex_column_start">
                        <div class="header border">跨境在库数</div>
                        <div class="content border flex_center_center fg">{{amountFormat (item.purchasesale_cross_result.avaliable_num,0)}}</div>
                        <div class="header border">一般贸易在库数</div>
                        <div class="content border flex_center_center fg">{{amountFormat (item.purchasesale_common_result.avaliable_num,0)}}</div>
                      </el-col>
                      <el-col :span="6" class="flex_column_start">
                        <div class="header border">跨境销售数</div>
                        <div class="content border flex_center_center fg">{{amountFormat (item.purchasesale_cross_result.actual_out_num,0)}}</div>
                        <div class="header border">一般贸易销售数</div>
                        <div class="content border flex_center_center fg">{{amountFormat (item.purchasesale_common_result.actual_out_num,0)}}</div>
                      </el-col>
                      <el-col :span="3" class="flex_column_start">
                        <div class="header border">跨境在库销售比</div>
                        <div class="content border flex_center_center fg">{{item.purchasesale_cross_result.purching_sales_rate}}</div>
                        <div class="header border">一般贸易在库销售比</div>
                        <div class="content border flex_center_center fg">{{item.purchasesale_common_result.purching_sales_rate}}</div>
                      </el-col>
                      <el-col :span="6" class="flex_column_start">
                        <div v-if="item.type=='read'" class="content border flex_center_center fg">{{item.purchasesale_cross_result.score*100}}%</div>
                        <div v-if="item.type=='edit'" class="content border flex_center_center flex_column fg">
                          <el-input style="width:150px" v-trim v-model='item.purchasesale_cross_result.score_input' :disabled="(checkPermission(['purchase-manager'])&&userinfo.team=='purchase_manager_cross')?true:false" @change="changeScore(index)" clearable>
                            <template slot="append">%</template>
                          </el-input>
                          <el-input style="width:150px;margin:2px 0 0 0" v-trim v-model='item.purchasesale_cross_result.remark' :disabled="(checkPermission(['purchase-manager'])&&userinfo.team=='purchase_manager_cross')?true:false" type="textarea"></el-input>
                        </div>
                        <div v-if="item.type=='read'" class="content border flex_center_center fg">{{item.purchasesale_common_result.score*100}}%</div>
                        <div v-if="item.type=='edit'" class="content border flex_center_center flex_column fg">
                          <el-input style="width:150px" v-trim v-model='item.purchasesale_common_result.score_input' :disabled="(checkPermission(['purchase-manager'])&&userinfo.team=='purchase_manager_cross')?true:false" @change="changeScore(index)" clearable>
                            <template slot="append">%</template>
                          </el-input>
                          <el-input style="width:150px;margin:2px 0 0 0" v-trim v-model='item.purchasesale_common_result.remark' :disabled="(checkPermission(['purchase-manager'])&&userinfo.team=='purchase_manager_cross')?true:false" type="textarea"></el-input>
                        </div>
                      </el-col>
                    </el-row>
                    <el-row type="flex">
                      <el-col :span="3" class="flex_column_start">
                        <div class=" border flex_center_center fg">优势货款结算方式订单</div>
                      </el-col>
                      <el-col :span="6" class="flex_column_start">
                        <div class="header border">30天账期和货到付款的采购订单金额</div>
                        <div class="content border flex_center_center fg">{{amountFormat (item.advantage_result.advantage_amount)}}</div>

                      </el-col>
                      <el-col :span="6" class="flex_column_start">
                        <div class="header border">总订单金额</div>
                        <div class="content border flex_center_center fg">{{amountFormat (item.advantage_result.team_goods_amount)}}</div>
                      </el-col>
                      <el-col :span="3" class="flex_column_start">
                        <div class="header border">优势采购订单占比</div>
                        <div class="content border flex_center_center fg">{{(Number(item.advantage_result.advantage_rate)*100).toFixed(2)}}%</div>
                      </el-col>
                      <el-col :span="6" class="flex_column_start">
                        <div v-if="item.type=='read'" class="content border flex_center_center fg">{{item.advantage_result.score*100}}%</div>
                        <div v-if="item.type=='edit'" class="content border flex_center_center flex_column fg">

                          <el-input style="width:150px" v-trim v-model='item.advantage_result.score_input' :disabled="(checkPermission(['purchase-manager'])&&userinfo.team=='purchase_manager_cross')?true:false" @change="changeScore(index)" clearable>
                            <template slot="append">%</template>
                          </el-input>
                          <el-input style="width:150px;margin:2px 0 0 0" v-trim v-model='item.advantage_result.remark' :disabled="(checkPermission(['purchase-manager'])&&userinfo.team=='purchase_manager_cross')?true:false" type="textarea"></el-input>
                        </div>
                      </el-col>
                    </el-row>
                    <el-row type="flex">
                      <el-col :span="3" class="flex_column_start">
                        <div class="border flex_center_center fg">平均毛利率</div>
                      </el-col>
                      <el-col :span="6" class="flex_column_start">
                        <div class="header border">总利润</div>
                        <div class="content border flex_center_center fg">{{amountFormat (item.grossprofit_result.gross_profit)}}</div>

                      </el-col>
                      <el-col :span="6" class="flex_column_start">
                        <div class="header border">总销售额</div>
                        <div class="content border flex_center_center fg">{{amountFormat (item.grossprofit_result.actual_out_amount)}}</div>
                      </el-col>
                      <el-col :span="3" class="flex_column_start">
                        <div class="header border">平均毛利率</div>
                        <div class="content border flex_center_center fg">{{(item.grossprofit_result.gross_profit_rate*100).toFixed(2)}}%</div>
                      </el-col>
                      <el-col :span="6" class="flex_column_start">
                        <div v-if="item.type=='read'" class="content border flex_center_center fg">{{item.grossprofit_result.score*100}}%</div>
                        <div v-if="item.type=='edit'" class="content border flex_center_center flex_column fg">
                          <el-input style="width:150px" v-trim v-model='item.grossprofit_result.score_input' @change="changeScore(index)" :disabled="(checkPermission(['purchase-manager'])&&userinfo.team=='purchase_manager_cross')?true:false" clearable>
                            <template slot="append">%</template>
                          </el-input>
                          <el-input style="width:150px;margin:2px 0 0 0" v-trim v-model='item.grossprofit_result.remark' :disabled="(checkPermission(['purchase-manager'])&&userinfo.team=='purchase_manager_cross')?true:false" type="textarea"></el-input>
                        </div>
                      </el-col>
                    </el-row>
                    <el-row type="flex">
                      <el-col :span="3" class="flex_column_start">
                        <div class="border flex_center_center fg">团队管理</div>
                      </el-col>
                      <el-col :span="15" class="flex_column_start">
                        <div class="header border">上级打分</div>
                        <div class="content border flex_center_center fg">{{item.superior_score}}</div>
                      </el-col>
                      <el-col :span="6" class="flex_column_start">
                        <div v-if="item.type=='read'" class="content border flex_center_center fg">{{item.superior_score*100}}%</div>
                        <div v-if="item.type=='edit'" class="content border flex_center_center fg">
                          <el-input style="width:150px" v-trim v-model='item.superior_score_input' @change="changeScore(index)" :disabled="(checkPermission(['purchase-manager'])&&userinfo.team=='purchase_manager_cross')?true:false" clearable>
                            <template slot="append">%</template>
                          </el-input>
                        </div>
                      </el-col>
                    </el-row>
                    <el-row type="flex">
                      <el-col :span="3" class="flex_column_start">
                        <div class="border flex_center_center fg">工作沟通</div>
                      </el-col>
                      <el-col :span="15" class="flex_column_start">
                        <div class="header border">C店打分</div>
                        <div class="content border flex_center_center fg">{{item.cshop_score}}</div>
                        <div class="header border">客服打分</div>
                        <div class="content border flex_center_center fg">{{item.service_score}}</div>
                      </el-col>
                      <el-col :span="6" class="flex_column_start">
                        <div v-if="item.type=='read'" class="content border flex_center_center fg">{{item.cshop_score*100}}%</div>
                        <div v-if="item.type=='edit'" class="content border flex_center_center fg">
                          <el-input style="width:150px" v-trim v-model='item.cshop_score_input'  @change="changeScore(index)" clearable>
                            <template slot="append">%</template>
                          </el-input>
                        </div>
                        <div v-if="item.type=='read'" class="content border flex_center_center fg">{{item.service_score*100}}%</div>
                        <div v-if="item.type=='edit'" class="content border flex_center_center fg">

                          <el-input style="width:150px" v-trim v-model='item.service_score_input' @change="changeScore(index)" clearable>
                            <template slot="append">%</template>
                          </el-input>
                        </div>
                      </el-col>
                    </el-row>

                  </el-col>
                  <el-col :span="8">
                    <el-row>
                      <el-col :span="4">
                        <div class="header border fg">&nbsp;</div>
                      </el-col>
                      <el-col :span="5">
                        <div class="header border">绩效占比</div>
                      </el-col>
                      <el-col :span="5">
                        <div class="header border">绩效基数(元)</div>
                      </el-col>
                      <el-col :span="5">
                        <div class="header border">实际得分</div>
                      </el-col>
                      <el-col :span="5">
                        <div class="header border">当月实际绩效</div>
                      </el-col>
                    </el-row>
                    <el-row type="flex">
                      <el-col :span="4" class="flex_column_start">
                        <div class="content border flex_center_center fg">岗位绩效</div>
                      </el-col>
                      <el-col :span="5" class="flex_column_start">
                        <div class="content border flex_center_center fg">{{item.calculate_base_list[0].memo}}</div>
                      </el-col>
                      <el-col :span="5" class="flex_column_start">
                        <div class="content border flex_center_center fg">{{item.calculate_base_list[0].parent_code}}</div>
                      </el-col>
                      <el-col :span="5" class="flex_column_start">
                        <div class="content border flex_center_center fg">{{(Number(item.superior_score)+Number(item.cshop_score)+Number(item.service_score)).toFixed(2)}}</div>
                      </el-col>
                      <el-col :span="5" class="flex_column_start">
                        <div class="content border flex_center_center fg">{{(((Number(item.superior_score)+Number(item.cshop_score)+Number(item.service_score))).toFixed(2)/item.calculate_base_list[0].memo*item.calculate_base_list[0].parent_code).toFixed(2)}}</div>
                      </el-col>
                    </el-row>
                    <el-row type="flex">
                      <el-col :span="4" class="flex_column_start">
                        <div class="content border flex_center_center fg">业绩绩效</div>
                      </el-col>
                      <el-col :span="5" class="flex_column_start">
                        <div class="content border flex_center_center fg">{{item.calculate_base_list[1].memo}}</div>
                      </el-col>
                      <el-col :span="5" class="flex_column_start">
                        <div class="content border flex_center_center fg">{{item.calculate_base_list[1].parent_code}}</div>
                      </el-col>
                      <el-col :span="5" class="flex_column_start">
                        <div class="content border flex_center_center fg">{{(Number(item.new_product_result.score)+Number(item.grossprofit_result.score)+Number(item.advantage_result.score)+Number(item.purchasesale_common_result.score)+Number(item.purchasesale_cross_result.score)+Number(item.stock_out_result.score)).toFixed(2)}}</div>
                      </el-col>
                      <el-col :span="5" class="flex_column_start">
                        <div class="content border flex_center_center fg">{{(((Number(item.new_product_result.score)+Number(item.grossprofit_result.score)+Number(item.advantage_result.score)+Number(item.purchasesale_common_result.score)+Number(item.purchasesale_cross_result.score)+Number(item.stock_out_result.score))).toFixed(2)/item.calculate_base_list[1].memo*item.calculate_base_list[1].parent_code).toFixed(2)}}</div>
                      </el-col>
                    </el-row>
                  </el-col>
                </el-row>

              </div>
              <div v-if="item.team=='purchase_manager_common'" class="score_table">
                <el-col :span="16">
                  <el-row>
                    <el-col :span="3">
                      <div class="header border">考核内容</div>
                    </el-col>
                    <el-col :span="15">
                      <div class="header border">实际完成</div>
                    </el-col>
                    <el-col :span="6">
                      <div class="header border">奖励金额</div>
                    </el-col>
                  </el-row>

                  <el-row type="flex">
                    <el-col :span="3" class="flex_column_start">
                      <div class=" border flex_center_center fg">新开发产品数</div>
                    </el-col>
                    <el-col :span="15" class="flex_column_start">
                      <div class="header border">新开发产品数</div>
                      <div class="content border flex_center_center fg">{{item.new_product_result.spec_no_count}}</div>
                    </el-col>
                    <el-col :span="6" class="flex_column_start">
                      <div v-if="item.type=='read'" class="content border flex_center_center fg">{{item.new_product_result.score}}</div>
                      <div v-if="item.type=='edit'" class="content border flex_center_center flex_column fg">
                        <el-input style="width:150px" v-trim v-model='item.new_product_result.score' clearable></el-input>
                        <el-input style="width:150px;margin:2px 0 0 0" v-trim v-model='item.new_product_result.remark' type="textarea"></el-input>
                      </div>
                    </el-col>
                  </el-row>
                  <el-row type="flex">
                    <el-col :span="3" class="flex_column_start">
                      <div class=" border flex_center_center fg">销售金额</div>
                    </el-col>
                    <el-col :span="5" class="flex_column_start">
                      <div class="header border">发货金额</div>
                      <div class="content border flex_center_center fg">{{amountFormat (item.salesamount_result.stock_out_amount)}}</div>
                    </el-col>
                    <el-col :span="5" class="flex_column_start">
                      <div class="header border">退货金额</div>
                      <div class="content border flex_center_center fg">{{amountFormat (item.salesamount_result.return_amount)}}</div>
                    </el-col>
                    <el-col :span="5" class="flex_column_start">
                      <div class="header border">实际销售额</div>
                      <div class="content border flex_center_center fg">{{amountFormat (item.salesamount_result.actual_out_amount)}}</div>
                    </el-col>
                    <el-col :span="6" class="flex_column_start">
                      <div v-if="item.type=='read'" class="content border flex_center_center fg">{{item.salesamount_result.score}}</div>
                      <div v-if="item.type=='edit'" class="content border flex_center_center flex_column fg">
                        <el-input style="width:150px" v-trim v-model='item.salesamount_result.score' clearable></el-input>
                        <el-input style="width:150px;margin:2px 0 0 0" v-trim v-model='item.salesamount_result.remark' type="textarea"></el-input>
                      </div>
                    </el-col>
                  </el-row>
                  <el-row>
                    <el-col :span="3">
                      <div class="header border">考核内容</div>
                    </el-col>
                    <el-col :span="12">
                      <div class="header border">绩效明细</div>
                    </el-col>
                    <el-col :span="3">
                      <div class="header border">实际完成</div>
                    </el-col>
                    <el-col :span="6">
                      <div class="header border">奖惩系数</div>
                    </el-col>
                  </el-row>
                  <el-row type="flex">
                    <el-col :span="3" class="flex_column_start">
                      <div class=" border flex_center_center fg">断货产品占比</div>
                    </el-col>
                    <el-col :span="6" class="flex_column_start">
                      <div class="header border">总断货次数</div>
                      <div class="content border flex_center_center fg cp" style="text-decoration: underline;" @click="getDetail(item)">{{item.stock_out_result.stock_out_good_num}}</div>
                    </el-col>
                    <el-col :span="6" class="flex_column_start">
                      <div class="header border">总商品个数</div>
                      <div class="content border flex_center_center">{{item.stock_out_result.goods_count}}</div>
                    </el-col>
                    <el-col :span="3" class="flex_column_start">
                      <div class="header border">断货产品占比</div>
                      <div class="content border flex_center_center fg">{{(Number(item.stock_out_result.stock_out_rate)*100).toFixed(2)}}%</div>
                    </el-col>
                    <el-col :span="6" class="flex_column_start">
                      <div v-if="item.type=='read'" class="content border flex_center_center fg">{{item.stock_out_result.score*100}}%</div>
                      <div v-if="item.type=='edit'" class="content border flex_center_center flex_column fg">
                        <el-input style="width:150px" v-trim v-model='item.stock_out_result.score_input' @change="changeScore(index)" clearable>
                          <template slot="append">%</template>
                        </el-input>
                        <el-input style="width:150px;margin:2px 0 0 0" v-trim v-model='item.stock_out_result.remark' type="textarea"></el-input>
                      </div>
                    </el-col>
                  </el-row>
                  <el-row type="flex">
                    <el-col :span="3" class="flex_column_start">
                      <div class=" border flex_center_center fg">产品滞销</div>
                    </el-col>
                    <el-col :span="3" class="flex_column_start">
                      <div class="header border">实际销售数</div>
                      <div class="content border flex_center_center">{{amountFormat (item.unablesales_result.actual_out_num,0)}}</div>
                    </el-col>
                    <el-col :span="3" class="flex_column_start">
                      <div class="header border">实际销售额</div>
                      <div class="content border flex_center_center">{{amountFormat (item.unablesales_result.actual_out_amount,0)}}</div>
                    </el-col>
                    <el-col :span="3" class="flex_column_start">
                      <div class="header border">当前库存数</div>
                      <div class="content border flex_center_center">{{amountFormat (item.unablesales_result.avaliable_num,0)}}</div>
                    </el-col>
                    <el-col :span="3" class="flex_column_start">
                      <div class="header border">库存总成本</div>
                      <div class="content border flex_center_center">{{amountFormat (item.unablesales_result.unsalable_stock_amount,0)}}</div>
                    </el-col>
                    <el-col :span="3" class="flex_column_start">
                      <div class="header border">滞销时长</div>
                      <div class="content border flex_center_center fg">{{item.unablesales_result.stock_age}}</div>
                    </el-col>
                    <el-col :span="6" class="flex_column_start">
                      <div v-if="item.type=='read'" class="content border flex_center_center fg">{{item.unablesales_result.score*100}}%</div>
                      <div v-if="item.type=='edit'" class="content border flex_center_center flex_column fg">
                        <el-input style="width:150px" v-trim v-model='item.unablesales_result.score_input' @change="changeScore(index)" clearable>
                          <template slot="append">%</template>
                        </el-input>
                        <el-input style="width:150px;margin:2px 0 0 0" v-trim v-model='item.unablesales_result.remark' type="textarea"></el-input>
                      </div>
                    </el-col>
                  </el-row>
                  <el-row type="flex">
                    <el-col :span="3" class="flex_column_start">
                      <div class=" border flex_center_center fg">合计</div>
                    </el-col>
                    <el-col :span="21" class="flex_column_start">
                      <div class="content border flex_center_center fg">{{(Number((Number(item.new_product_result.score)+ Number(item.salesamount_result.score)))*item.stock_out_result.score*item.unablesales_result.score).toFixed(2)}}</div>
                    </el-col>
                  </el-row>

                </el-col>

              </div>
            </div>

          </div>
        </el-collapse-item>
      </el-collapse>
      <el-dialog title="断货明细" :visible.sync="dialogTableVisible" :append-to-body="true" width="50%">
        <el-table v-loading="listLoading1" :key="0" ref="table" :data="detailList" border fit stripe highlight-current-row  style="width: 100%;" :height="400" header-cell-class-name="headerstyle">
          <el-table-column label='商品编码' sortable="custom" width="150" prop='spec_no' align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.spec_no}}</span>
            </template>
          </el-table-column>
          <el-table-column label='商品名称' sortable="custom" prop='goods_name' align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.goods_name}}</span>
            </template>
          </el-table-column>
          <el-table-column label='断货日期' sortable="custom" width="150" prop='flag_date' align="center">
          </el-table-column>
        </el-table>
        <pagination v-show="total1>0" :total="total1" :page.sync="listQuery1.page_no" :limit.sync="listQuery1.page_size" @pagination="getStockDetail" />
        <div slot="footer" class="dialog-footer">
          <el-button @click="dialogTableVisible = false">关闭</el-button>
        </div>
      </el-dialog>
    </div>

    <!-- <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" /> -->
  </div>
</template>
<script>
import { GetManagerKpiAssessList, ConfirmManagerData,GetStockOutDetailList } from "@/api/personnelmanagement";
import { GetBaseDataByCodetype } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import checkPermission from "@/utils/permission"; // 权限判断函数
import { parseTime, amountFormat } from "@/utils/index";
import BuyingScore from "./components/BuyingScore";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import CountTo from "vue-count-to";
export default {
  name: "inspectionScore",
  components: { Pagination, CountTo, BuyingScore },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: true, //加载loading
      loading: false,
      listQuery: {
        month: parseTime(
          new Date(new Date().getTime() - 30 * 24 * 60 * 60 * 1000),
          "{y}-{m}"
        )
      }, //搜索条件
      list: [],
      list_copy: [],
      activeNames: 131,
      type: "read",
      formdata: {},
      userinfo: {},
      dialogTableVisible: false,
      listLoading1: true,
      detailList: [],
      total1: 0,
      listQuery1: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      }
    };
  },
  created() {
    // 获取信息
    this.userinfo = this.$store.getters.userinfo;
    this.getInfo();
    this.getList();
  },
  methods: {
    checkPermission,
    // 获取列表
    getList() {
      this.listLoading = true;
      GetManagerKpiAssessList(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          response.data.res_content.forEach(element => {
            element.type = "read";
          });
          this.list = response.data.res_content;
          // this.activeNames = response.data.res_content[0].assess_user;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getInfo() {},

    handleEdit(i) {
      this.list[i].type = "edit";
      if (this.list[i].team == "purchase_manager_cross") {
        this.$set(
          this.list[i].new_product_result,
          "score_input",
          this.list[i].new_product_result.score * 100
        );

        this.$set(
          this.list[i].purchasesale_cross_result,
          "score_input",
          this.list[i].purchasesale_cross_result.score * 100
        );
        this.$set(
          this.list[i].purchasesale_common_result,
          "score_input",
          this.list[i].purchasesale_common_result.score * 100
        );
        this.$set(
          this.list[i].advantage_result,
          "score_input",
          this.list[i].advantage_result.score * 100
        );
        this.$set(
          this.list[i].grossprofit_result,
          "score_input",
          this.list[i].grossprofit_result.score * 100
        );
        this.$set(
          this.list[i],
          "superior_score_input",
          this.list[i].superior_score * 100
        );
        this.$set(
          this.list[i],
          "cshop_score_input",
          this.list[i].cshop_score * 100
        );
        this.$set(
          this.list[i],
          "service_score_input",
          this.list[i].service_score * 100
        );
        this.$set(this.list[i].purchasesale_cross_result, "remark", "");
        this.$set(this.list[i].purchasesale_common_result, "remark", "");
        this.$set(this.list[i].advantage_result, "remark", "");
        this.$set(this.list[i].grossprofit_result, "remark", "");
      }

      if (this.list[i].team == "purchase_manager_common") {
        this.$set(
          this.list[i].unablesales_result,
          "score_input",
          this.list[i].unablesales_result.score * 100
        );
        this.$set(this.list[i].unablesales_result, "remark", "");
        this.$set(this.list[i].salesamount_result, "remark", "");
      }
      this.$set(
        this.list[i].stock_out_result,
        "score_input",
        this.list[i].stock_out_result.score * 100
      );
      this.$set(this.list[i].new_product_result, "remark", "");
      this.$set(this.list[i].stock_out_result, "remark", "");
    },
    handleSave(i) {
      if (this.list[i].team == "purchase_manager_cross") {
        this.handleCheckManager(i);
      } else if (this.list[i].team == "purchase_manager_common") {
        this.handleCheckCommon(i);
      }
    },

    // 格式组合
    handleCheckManager(i) {
      var item = Object.assign(this.list[i], {});
      GetManagerKpiAssessList(this.listQuery).then(response => {
        if (response.data.res_status_code == 0) {
          let list_copy = Object.assign(response.data.res_content, {});
          this.list_copy = list_copy;
          if (
            item.new_product_result.score !==
            this.list_copy[i].new_product_result.score
          ) {
            if (item.new_product_result.remark == "") {
              this.$message({
                type: "error",
                message: "请填写备注"
              });
              return false;
            }
          }

          if (
            item.stock_out_result.score !==
            this.list_copy[i].stock_out_result.score
          ) {
            if (item.stock_out_result.remark == "") {
              this.$message({
                type: "error",
                message: "请填写备注"
              });
              return false;
            }
          }
          if (
            item.purchasesale_cross_result.score !==
            this.list_copy[i].purchasesale_cross_result.score
          ) {
            if (item.purchasesale_cross_result.remark == "") {
              this.$message({
                type: "error",
                message: "请填写备注"
              });
              return false;
            }
          }
          if (
            item.purchasesale_common_result.score !==
            this.list_copy[i].purchasesale_common_result.score
          ) {
            if (item.purchasesale_common_result.remark == "") {
              this.$message({
                type: "error",
                message: "请填写备注"
              });
              return false;
            }
          }
          if (
            item.advantage_result.score !==
            this.list_copy[i].advantage_result.score
          ) {
            if (item.advantage_result.remark == "") {
              this.$message({
                type: "error",
                message: "请填写备注"
              });
              return false;
            }
          }
          if (
            item.grossprofit_result.score !==
            this.list_copy[i].grossprofit_result.score
          ) {
            if (item.grossprofit_result.remark == "") {
              this.$message({
                type: "error",
                message: "请填写备注"
              });
              return false;
            }
          }
          if (
            item.new_product_result.score !==
            this.list_copy[i].new_product_result.score
          ) {
            if (item.new_product_result.remark !== "") {
              item.new_product_result.remark =
                item.new_product_result.remark +
                "(原始值：" +
                this.list_copy[i].new_product_result.score +
                "；更改后：" +
                item.new_product_result.score +
                ")";
            }
          }
          if (
            item.stock_out_result.score !==
            this.list_copy[i].stock_out_result.score
          ) {
            if (item.stock_out_result.remark !== "") {
              item.stock_out_result.remark =
                item.stock_out_result.remark +
                "(原始值：" +
                this.list_copy[i].stock_out_result.score +
                "；更改后：" +
                item.stock_out_result.score +
                ")";
            }
          }
          if (
            item.purchasesale_cross_result.score !==
            this.list_copy[i].purchasesale_cross_result.score
          ) {
            if (item.purchasesale_cross_result.remark !== "") {
              item.purchasesale_cross_result.remark =
                item.purchasesale_cross_result.remark +
                "(原始值：" +
                this.list_copy[i].purchasesale_cross_result.score +
                "；更改后：" +
                item.purchasesale_cross_result.score +
                ")";
            }
          }
          if (
            item.purchasesale_common_result.score !==
            this.list_copy[i].purchasesale_common_result.score
          ) {
            if (item.purchasesale_common_result.remark !== "") {
              item.purchasesale_common_result.remark =
                item.purchasesale_common_result.remark +
                "(原始值：" +
                this.list_copy[i].purchasesale_common_result.score +
                "；更改后：" +
                item.purchasesale_common_result.score +
                ")";
            }
          }
          if (
            item.advantage_result.score !==
            this.list_copy[i].advantage_result.score
          ) {
            if (item.advantage_result.remark !== "") {
              item.advantage_result.remark =
                item.advantage_result.remark +
                "(原始值：" +
                this.list_copy[i].advantage_result.score +
                "；更改后：" +
                item.advantage_result.score +
                ")";
            }
          }
          if (
            item.grossprofit_result.score !==
            this.list_copy[i].grossprofit_result.score
          ) {
            if (item.grossprofit_result.remark !== "") {
              item.grossprofit_result.remark =
                item.grossprofit_result.remark +
                "(原始值：" +
                this.list_copy[i].grossprofit_result.score +
                "；更改后：" +
                item.grossprofit_result.score +
                ")";
            }
          }
          item.total_reward_amount =
            Number(
              (
                (Number(item.superior_score) +
                  Number(item.cshop_score) +
                  Number(item.service_score)) /
                item.calculate_base_list[0].memo *
                item.calculate_base_list[0].parent_code
              ).toFixed(2)
            ) +
            Number(
              (
                (Number(item.new_product_result.score) +
                  Number(item.grossprofit_result.score) +
                  Number(item.advantage_result.score) +
                  Number(item.purchasesale_common_result.score) +
                  Number(item.purchasesale_cross_result.score) +
                  Number(item.stock_out_result.score)) /
                item.calculate_base_list[1].memo *
                item.calculate_base_list[1].parent_code
              ).toFixed(2)
            );
          item.total_score =
            Number(item.new_product_result.score) +
            Number(item.grossprofit_result.score) +
            Number(item.advantage_result.score) +
            Number(item.purchasesale_common_result.score) +
            Number(item.purchasesale_cross_result.score) +
            Number(item.stock_out_result.score);
          this.handleSaveScore(item);
          this.list[i].type = "read";
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleCheckCommon(i) {
      var item = Object.assign(this.list[i], {});
      GetManagerKpiAssessList(this.listQuery).then(response => {
        if (response.data.res_status_code == 0) {
          let list_copy = Object.assign(response.data.res_content, {});
          this.list_copy = list_copy;
          if (
            item.new_product_result.score !==
            this.list_copy[i].new_product_result.score
          ) {
            if (item.new_product_result.remark == "") {
              this.$message({
                type: "error",
                message: "请填写备注"
              });
              return false;
            }
          }
          if (
            item.salesamount_result.score !==
            this.list_copy[i].salesamount_result.score
          ) {
            if (item.salesamount_result.remark == "") {
              this.$message({
                type: "error",
                message: "请填写备注"
              });
              return false;
            }
          }
          if (
            item.stock_out_result.score !==
            this.list_copy[i].stock_out_result.score
          ) {
            if (item.stock_out_result.remark == "") {
              this.$message({
                type: "error",
                message: "请填写备注"
              });
              return false;
            }
          }
          if (
            item.unablesales_result.score !==
            this.list_copy[i].unablesales_result.score
          ) {
            if (item.unablesales_result.remark == "") {
              this.$message({
                type: "error",
                message: "请填写备注"
              });
              return false;
            }
          }
          if (
            item.new_product_result.score !==
            this.list_copy[i].new_product_result.score
          ) {
            if (item.new_product_result.remark !== "") {
              item.new_product_result.remark =
                item.new_product_result.remark +
                "(原始值：" +
                this.list_copy[i].new_product_result.score +
                "；更改后：" +
                item.new_product_result.score +
                ")";
            }
          }
          if (
            item.salesamount_result.score !==
            this.list_copy[i].salesamount_result.score
          ) {
            if (item.salesamount_result.remark !== "") {
              item.salesamount_result.remark =
                item.salesamount_result.remark +
                "(原始值：" +
                this.list_copy[i].salesamount_result.score +
                "；更改后：" +
                item.salesamount_result.score +
                ")";
            }
          }
          if (
            item.stock_out_result.score !==
            this.list_copy[i].stock_out_result.score
          ) {
            if (item.stock_out_result.remark !== "") {
              item.stock_out_result.remark =
                item.stock_out_result.remark +
                "(原始值：" +
                this.list_copy[i].stock_out_result.score +
                "；更改后：" +
                item.stock_out_result.score +
                ")";
            }
          }
          if (
            item.unablesales_result.score !==
            this.list_copy[i].unablesales_result.score
          ) {
            if (item.unablesales_result.remark !== "") {
              item.unablesales_result.remark =
                item.unablesales_result.remark +
                "(原始值：" +
                this.list_copy[i].unablesales_result.score +
                "；更改后：" +
                item.unablesales_result.score +
                ")";
            }
          }
          item.total_reward_amount = (
            Number(
              Number(item.new_product_result.score) +
                Number(item.salesamount_result.score)
            ) *
            item.stock_out_result.score *
            item.unablesales_result.score
          ).toFixed(2);
          this.handleSaveScore(item);
          this.list[i].type = "read";
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleSaveScore(item) {
      console.log(JSON.stringify(item));
      ConfirmManagerData(item).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "保存成功"
          });
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    changeScore(i) {
      if (this.list[i].team == "purchase_manager_cross") {
        this.list[i].new_product_result.score =
          this.list[i].new_product_result.score_input / 100;
        this.list[i].stock_out_result.score =
          this.list[i].stock_out_result.score_input / 100;
        this.list[i].purchasesale_cross_result.score =
          this.list[i].purchasesale_cross_result.score_input / 100;
        this.list[i].purchasesale_common_result.score =
          this.list[i].purchasesale_common_result.score_input / 100;
        this.list[i].advantage_result.score =
          this.list[i].advantage_result.score_input / 100;
        this.list[i].grossprofit_result.score =
          this.list[i].grossprofit_result.score_input / 100;
        this.list[i].superior_score = this.list[i].superior_score_input / 100;
        this.list[i].cshop_score = this.list[i].cshop_score_input / 100;
        this.list[i].service_score = this.list[i].service_score_input / 100;
      }
      if (this.list[i].team == "purchase_manager_common") {
        this.list[i].unablesales_result.score =
          this.list[i].unablesales_result.score_input / 100;
      }
      this.list[i].stock_out_result.score =
        this.list[i].stock_out_result.score_input / 100;
    },
    getDetail(item) {
      this.dialogTableVisible = true;
      this.listLoading1 = false;
      this.getStockDetail(item);
    },
    getStockDetail(item) {
      this.listQuery1.month = this.listQuery.month;
      if(item.assess_user=='purchase_manager_cross'){
        this.listQuery1.team='cross'
      }else if(item.assess_user=='purchase_manager_common'){
        this.listQuery1.team='朱风'
      }
      GetStockOutDetailList(this.listQuery1).then(response => {
        if (response.data.res_status_code == 0) {
          this.detailList = response.data.res_content.data_list;
          this.total1 = response.data.res_content.total_count;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    amountFormat
  }
};
//{"search":[{"type":"select","placeholder":"选择店铺","model":"shop_no","dataname":"","func":"GetShopByUser","label":"shop_name","value":"shop_no","format":"","data":"shopList"},{"type":"select","placeholder":"选择仓库","data":"warehouseList","func":"GetWarehouseList","label":"warehouse_name","value":"warehouse_no","model":"warehouse_no"},{"placeholder":"选择品牌","type":"select","model":"brand_code","func":"GetBrandList","data":"brandList","value":"brand_code","label":"brand_name"},{"model":"goods_no","placeholder":"商品编码","type":"input"},{"type":"input","placeholder":"商品名称","model":"goods_name"}],"add":{"show":false,"link":""},"table":[{"label":"商品编码","prop":"goods_no","content":"goods_no","type":"text"},{"prop":"goods_name","content":"goods_name","type":"text","label":"商品名称"},{"label":"品牌","prop":"brand_name","content":"brand_name","type":"text"},{"prop":"warehouse_name","content":"warehouse_name","type":"text","label":"仓库名称"},{"prop":"avaliable_num","content":"avaliable_num","type":"text","label":"可用库存"},{"prop":"cost_price","content":"cost_price","type":"text","label":"成本价"},{"label":"市场价","prop":"market_price","content":"market_price","type":"text"},{"prop":"tax_fee","content":"tax_fee","type":"text","label":"税费"},{"label":"预估含税价","prop":"tax_price","content":"tax_price","type":"text"},{"content":"is_high_rate","prop":"is_high_rate","label":"是否高税率商品","type":"tag","enum":[{"type":"primary","status_code":"1","status":"是"},{"type":"primary","status_code":"0","status":"不是"}]},{"label":"采购周期","prop":"procurement_cycle","content":"procurement_cycle","type":"text"}],"name":"cstoreGoodList","file":"cstore","pagesize":"50","port":"GetProductList"}
</script>
<style lang="scss" scoped>
.card-panel-num {
  font-size: 20px;
}
.important_color {
  color: #cc3333;
}
.score_table {
  padding: 10px 0;
  .header {
    text-align: center;
    font-size: 14px;
    font-weight: bold;
  }
  .border {
    border: 1px solid #ccc;
  }
  .content {
    text-align: center;
    min-height: 60px;
    background: rgba(77, 147, 159, 0.1607843137254902);
  }
}
</style>


