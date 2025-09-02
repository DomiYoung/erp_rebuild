<template>
  <!-- 物料详情组件 -->
  <el-form
    ref="ruleForm"
    :model="formData"
    :rules="rules"
    :disabled="operation_type === 'view' && type === '2'"
    label-width="140px"
  >
    <el-row :gutter="10">

      <el-col :span="14">
        <el-form-item
          :class="calssCom('oak_spec_no')"
          label="物料名称"
          prop="oak_spec_no"
        >
          <div
            class="max-width mrp-name"
            @mouseenter="mouseoverType('oak_spec_no')"
            @mouseleave="mouseleaveType('oak_spec_no')"
          >
            <div v-if="showFn('oak_spec_no')" class="tips">
              {{ changeObj["oak_spec_no"] }}
            </div>
            <el-select
              ref="specNo"
              v-model="formData.oak_spec_no"
              v-trim
              :remote-method="remoteMrpProducts"
              :disabled="Object.keys(changeObj).includes('oak_spec_no')||isFormNormal"
              :popper-append-to-body="false"
              clearable
              placeholder="物料名称"
              remote
              filterable
              @change="changeOakSpec"
            >
              <el-option
                v-for="item in mrpList"
                :key="item.oakSpecNo"
                :label="item.goodsName"
                :value="item.oakSpecNo"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="7">
        <el-form-item
          :class="[
            redList.includes('status') ? 'red' : '',
          ]"
          label="物料状态"
        >
          <div
            class="max-width "
            @mouseenter="mouseoverType('status')"
            @mouseleave="mouseleaveType('status')"
          >
            <div v-if="showFn('status')" class="tips">
              {{ changeObj["status"] }}
            </div>
            <el-input
              v-model="objFormStatus[formData.status]"
              v-trim
              placeholder=""
              clearable
              filterable
              disabled
              class=""
            />
          </div>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row :gutter="10">
      <el-col :span="21">
        <el-form-item
          :class="calssCom('factory_id')"
          label="工厂"
          prop="factory_id"
        >
          <div
            class="max-width"
            @mouseenter="mouseoverType('factory_id')"
            @mouseleave="mouseleaveType('factory_id')"
          >
            <div v-if="showFn('factory_id')" class="tips">
              {{ changeObj["factory_id"] }}
            </div>
            <el-select
              v-model="formData.factory_id"
              v-trim
              :disabled="Object.keys(changeObj).includes('factory_id')"
              placeholder="工厂"
              filterable
              @change="changeFactory"
            >
              <el-option
                v-for="item in baseInfo.factory"
                :key="item.code"
                :label="item.name"
                :value="item.code"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
    </el-row>
    <el-collapse v-model="activeNames">

      <el-collapse-item name="1">
        <template slot="title">
          <div class="w100 title">
            <div class="green">#常规数据</div>
          </div>
        </template>
        <el-row :gutter="10">
          <el-col :span="7">
            <el-form-item
              :class="calssCom('unit')"
              label="基本计量单位"
              prop="unit"
            >
              <div
                class="max-width"
                @mouseenter="mouseoverType('unit')"
                @mouseleave="mouseleaveType('unit')"
              >
                <div v-if="showFn('unit')" class="tips">
                  {{ changeObj["unit"] }}
                </div>
                <el-input
                  v-model="formData.unit"
                  v-trim
                  :disabled="Object.keys(changeObj).includes('unit')||Boolean(objSpec?objSpec.mapleUnitName:false)"
                  placeholder="请输入基本计量单位"
                  clearable
                  filterable
                  @input="$forceUpdate()"
                />

              </div>
            </el-form-item>
          </el-col>

          <el-col :span="7">
            <el-form-item
              :class="calssCom('purchase_group')"
              label="采购组"
              prop="purchase_group"
            >
              <div
                class="max-width"
                @mouseenter="mouseoverType('purchase_group')"
                @mouseleave="mouseleaveType('purchase_group')"
              >
                <div v-if="showFn('purchase_group')" class="tips">
                  {{ changeObj["purchase_group"] }}
                </div>
                <el-input
                  v-model="formData.purchase_group"
                  v-trim
                  :disabled="Object.keys(changeObj).includes('purchase_group')"
                  placeholder="请输入采购组"
                  clearable
                  filterable
                />

              </div>
            </el-form-item>
          </el-col>
          <el-col :span="7">

            <el-form-item
              :class="calssCom('abc_flag')"
              label="ABC标识"
              prop="abc_flag"
            >
              <div
                class="max-width"
                @mouseenter="mouseoverType('abc_flag')"
                @mouseleave="mouseleaveType('abc_flag')"
              >
                <div v-if="showFn('abc_flag')" class="tips">
                  {{ changeObj['abc_flag'] }}
                </div>
                <el-select
                  v-model="formData.abc_flag"
                  v-trim
                  :disabled="Object.keys(changeObj).includes('abc_flag')"
                  clearable
                  placeholder="ABC标识"
                  filterable
                >
                  <el-option
                    v-for="item in baseInfo.mrp_abc_flag"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>
              </div>
            </el-form-item>
          </el-col>
        </el-row>
      </el-collapse-item>
      <el-collapse-item name="2">
        <template slot="title">
          <div class="w100 title">
            <div class="green">#MRP过程</div>
          </div>
        </template>
        <el-row :gutter="10">
          <el-col :span="7">
            <el-form-item
              :class="calssCom('mrp_type')"
              label="MRP类型"
              prop="mrp_type"
            >
              <div
                class="max-width"
                @mouseenter="mouseoverType('mrp_type')"
                @mouseleave="mouseleaveType('mrp_type')"
              >
                <div v-if="showFn('mrp_type')" class="tips">
                  {{ changeObj["mrp_type"] }}
                </div>
                <el-select
                  v-model="formData.mrp_type"
                  v-trim
                  :disabled="Object.keys(changeObj).includes('mrp_type')"
                  clearable
                  placeholder="请选择"
                  filterable
                >
                  <el-option
                    v-for="item in baseInfo.mrp_type"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>
              </div>
            </el-form-item>
          </el-col>
          <el-col :span="7">
            <el-form-item
              :class="calssCom('mrp_time_bound')"
              label="计划的时界"
              prop="mrp_time_bound"
            >
              <div
                class="max-width"
                @mouseenter="mouseoverType('mrp_time_bound')"
                @mouseleave="mouseleaveType('mrp_time_bound')"
              >
                <div v-if="showFn('mrp_time_bound')" class="tips">
                  {{ changeObj["mrp_time_bound"] }}
                </div>
                <el-input-number
                  v-model="formData.mrp_time_bound"
                  :min="0"
                  :disabled="Object.keys(changeObj).includes('mrp_time_bound')"
                  :precision="0"
                  :controls="false"
                  placeholder="请输入计划的时界"
                  clearable
                  filterable
                />
              </div>
              <el-tooltip class="warn-icon" effect="dark" content=" 在此时间范围内的单据不自动影响，需要人工手动调整（实际）" placement="right">
                <i class="el-icon-warning"></i>
              </el-tooltip>
            </el-form-item>

          </el-col>

          <el-col :span="7">
            <el-form-item
              :class="calssCom('mrp_controller_id')"
              label="MRP控制员"
            >
              <div
                class="max-width"
                @mouseenter="mouseoverType('mrp_controller_id')"
                @mouseleave="mouseleaveType('mrp_controller_id')"
              >
                <div v-if="showFn('mrp_controller_id')" class="tips">
                  {{ changeObj["mrp_controller_id"] }}
                </div>

                <el-select
                  v-model="formData.mrp_controller_id"
                  v-trim
                  :remote-method="remoteUser"
                  :disabled="Object.keys(changeObj).includes('mrp_controller_id')"
                  clearable
                  placeholder="MRP控制员"
                  remote
                  filterable
                >
                  <el-option
                    v-for="item in userList"
                    :key="item.user_name"
                    :label="item.user_name"
                    :value="item.id"
                  />
                </el-select>
              </div>
            </el-form-item>
          </el-col>

        </el-row>
      </el-collapse-item>
      <el-collapse-item name="3">
        <template slot="title">
          <div class="w100 title">
            <div class="green">#批量数据</div>
          </div>
        </template>
        <el-row :gutter="10">
          <el-col :span="7">
            <el-form-item
              :class="calssCom('batch_size')"
              label="批量大小"
              prop="batch_size"
            >
              <div
                class="max-width"
                @mouseenter="mouseoverType('batch_size')"
                @mouseleave="mouseleaveType('batch_size')"
              >
                <div v-if="showFn('batch_size')" class="tips">
                  {{ changeObj["batch_size"] }}
                </div>
                <el-select
                  v-model="formData.batch_size"
                  v-trim
                  :disabled="Object.keys(changeObj).includes('batch_size')"
                  clearable
                  placeholder="批量大小"
                  filterable
                >
                  <el-option
                    v-for="item in baseInfo.mrp_batch_size"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>
              </div>
            </el-form-item>
          </el-col>
          <el-col :span="7">
            <el-form-item
              :class="calssCom('rounded_value')"
              label="舍入值"
              prop="rounded_value"
            >
              <div
                class="max-width"
                @mouseenter="mouseoverType('rounded_value')"
                @mouseleave="mouseleaveType('rounded_value')"
              >
                <div v-if="showFn('rounded_value')" class="tips">
                  {{ changeObj["rounded_value"] }}
                </div>
                <el-input-number
                  v-model="formData.rounded_value"
                  v-trim
                  :disabled="Object.keys(changeObj).includes('rounded_value')"
                  :min="0"
                  :controls="false"
                  :precision="0"
                  placeholder="请输入舍入值"
                  clearable
                  filterabletype
                />

              </div>
              <el-tooltip class="warn-icon" effect="dark" content="订货量向上取整的数字，可以理解为箱规" placement="right">
                <i class="el-icon-warning"></i>
              </el-tooltip>
            </el-form-item>
          </el-col>
          <el-col :span="7">
            <el-form-item
              :class="calssCom('min_batch_size')"
              label="最小批量大小"
              prop="min_batch_size"
            >
              <div
                class="max-width"
                @mouseenter="mouseoverType('min_batch_size')"
                @mouseleave="mouseleaveType('min_batch_size')"
              >
                <div v-if="showFn('min_batch_size')" class="tips">
                  {{ changeObj["min_batch_size"] }}
                </div>
                <el-input-number
                  v-model="formData.min_batch_size"
                  v-trim
                  :disabled="Object.keys(changeObj).includes('min_batch_size')"
                  :min="0"
                  :controls="false"
                  :precision="0"
                  placeholder="请输入最小批量大小"
                  clearable
                  filterable
                />
              </div>
              <el-tooltip class="warn-icon" effect="dark" content=" 必须是舍入值的整数倍" placement="right">
                <i class="el-icon-warning"></i>
              </el-tooltip>
            </el-form-item>
          </el-col>

        </el-row>
      </el-collapse-item>
      <el-collapse-item name="4">
        <template slot="title">
          <div class="w100 title">
            <div class="green">#采购</div>
          </div>
        </template>
        <el-row :gutter="10">
          <el-col :span="7">
            <el-form-item
              :class="calssCom('purchase_way')"
              label="采购类型"
              prop="purchase_way"
            >
              <div
                class="max-width"
                @mouseenter="mouseoverType('purchase_way')"
                @mouseleave="mouseleaveType('purchase_way')"
              >
                <div v-if="showFn('purchase_way')" class="tips">
                  {{ changeObj["purchase_way"] }}
                </div>
                <el-select
                  v-model="formData.purchase_way"
                  v-trim
                  :disabled="Object.keys(changeObj).includes('purchase_way')"
                  clearable
                  placeholder="采购类型"
                  filterable
                >
                  <el-option
                    v-for="item in baseInfo.mrp_purchase_way"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>
              </div>
            </el-form-item>
          </el-col>
          <el-col :span="7">
            <el-form-item
              :class="calssCom('special_procurement')"
              label="特殊采购类"
              prop="special_procurement"
            >
              <div
                class="max-width"
                @mouseenter="mouseoverType('special_procurement')"
                @mouseleave="mouseleaveType('special_procurement')"
              >
                <div v-if="showFn('special_procurement')" class="tips">
                  {{ changeObj["special_procurement"] }}
                </div>
                <el-input
                  v-model="formData.special_procurement"
                  v-trim
                  :min="1"
                  :controls="false"
                  disabled
                  placeholder="请输入特殊采购类"
                  clearable
                  filterable
                />

              </div>
            </el-form-item>
          </el-col>
          <el-col :span="7">
            <el-form-item
              :class="calssCom('location')"
              label="生产存储地点"
              prop="location"
            >
              <div
                class="max-width"
                @mouseenter="mouseoverType('location')"
                @mouseleave="mouseleaveType('location')"
              >
                <div v-if="showFn('location')" class="tips">
                  {{ changeObj["location"] }}
                </div>
                <el-input
                  v-model="formData.location"
                  v-trim
                  :min="1"
                  :controls="false"
                  disabled
                  placeholder="请输入生产存储地点"
                  clearable
                  filterable
                />

              </div>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="10">
          <el-col :span="7">
            <el-form-item
              :class="calssCom('quota_arrangement')"
              label="配额安排"
              prop="quota_arrangement"
            >
              <div
                class="max-width"
                @mouseenter="mouseoverType('quota_arrangement')"
                @mouseleave="mouseleaveType('quota_arrangement')"
              >
                <div v-if="showFn('quota_arrangement')" class="tips">
                  {{ changeObj["quota_arrangement"] }}
                </div>
                <el-input
                  v-model="formData.quota_arrangement"
                  v-trim
                  :min="1"
                  :controls="false"
                  disabled
                  placeholder="请输入配额安排"
                  clearable
                  filterable
                />

              </div>
            </el-form-item>
          </el-col>
        </el-row>
      </el-collapse-item>

      <el-collapse-item name="5">
        <template slot="title">
          <div class="w100 title">
            <div class="green">#计划</div>
          </div>
        </template>
        <el-row :gutter="10">
          <el-col :span="7">
            <!-- :rules="formData.purchase_way==='F'?[
                { required: true, message: '请输入采购/生产提前期', trigger: 'blur' },

              ]:[]" -->
            <el-form-item
              :class="calssCom('planned_delivery_days')"
              label="采购/生产提前期"
              prop="planned_delivery_days"
            >
              <div
                class="max-width"
                @mouseenter="mouseoverType('planned_delivery_days')"
                @mouseleave="mouseleaveType('planned_delivery_days')"
              >
                <div v-if="showFn('planned_delivery_days')" class="tips">
                  {{ changeObj["planned_delivery_days"] }}
                </div>
                <el-input
                  v-model="formData.planned_delivery_days"
                  :disabled="Object.keys(changeObj).includes('planned_delivery_days')"
                  clearable
                  placeholder="请输入采购/生产提前期"
                  filterable
                  class="yellow-border"
                  oninput="value=value.replace(/[^\d]/g,'')"
                >
                  <template slot="append">天</template>
                </el-input>

              </div>
            </el-form-item>
          </el-col>
          <el-col :span="7">
            <el-form-item
              :class="calssCom('receiving_processing_days')"
              label="生产检验周期"
              prop="receiving_processing_days"
            >
              <div
                class="max-width"
                @mouseenter="mouseoverType('receiving_processing_days')"
                @mouseleave="mouseleaveType('receiving_processing_days')"
              >
                <div v-if="showFn('receiving_processing_days')" class="tips">
                  {{ changeObj["receiving_processing_days"] }}
                </div>
                <el-input
                  v-model="formData.receiving_processing_days"
                  :disabled="Object.keys(changeObj).includes('receiving_processing_days')"
                  oninput="value=value.replace(/[^\d]/g,'')"
                  clearable
                  placeholder="请输入生产检验周期"
                  filterable
                  class="yellow-border"
                >
                  <template slot="append">天</template>
                </el-input></div>
            </el-form-item>
          </el-col>
          <el-col :span="7">
            <el-form-item
              :class="calssCom('scheduling_margin_key')"
              label="计划边际码"
              prop="scheduling_margin_key"
            >
              <div
                class="max-width"
                @mouseenter="mouseoverType('scheduling_margin_key')"
                @mouseleave="mouseleaveType('scheduling_margin_key')"
              >
                <div v-if="showFn('scheduling_margin_key')" class="tips">
                  {{ changeObj["scheduling_margin_key"] }}
                </div>
                <el-input
                  v-model="formData.scheduling_margin_key"
                  v-trim
                  :min="1"
                  :controls="false"
                  disabled
                  placeholder="请输入计划边际码"
                  clearable
                  filterable
                />

              </div>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="10">
          <el-col :span="7">
            <el-form-item
              :class="calssCom('safety_days')"
              label="运输提前期"
              prop="safety_days"
            >
              <div
                class="max-width"
                @mouseenter="mouseoverType('safety_days')"
                @mouseleave="mouseleaveType('safety_days')"
              >
                <div v-if="showFn('safety_days')" class="tips">
                  {{ changeObj["safety_days"] }}
                </div>
                <el-input
                  v-model="formData.safety_days"
                  :disabled="Object.keys(changeObj).includes('safety_days')"
                  oninput="value=value.replace(/[^\d]/g,'')"
                  clearable
                  placeholder="请输入运输提前期"
                  filterable
                  class="yellow-border"
                >
                  <template slot="append">天</template>
                </el-input>
              </div>
            </el-form-item>
          </el-col>
          <el-col :span="7">
            <el-form-item
              :class="calssCom('shelve_days')"
              label="收货上架周期"
              prop="shelve_days"
            >
              <div
                class="max-width"
                @mouseenter="mouseoverType('shelve_days')"
                @mouseleave="mouseleaveType('shelve_days')"
              >
                <div v-if="showFn('shelve_days')" class="tips">
                  {{ changeObj["shelve_days"] }}
                </div>
                <el-input
                  v-model="formData.shelve_days"
                  :disabled="Object.keys(changeObj).includes('shelve_days')"
                  oninput="value=value.replace(/[^\d]/g,'')"
                  clearable
                  placeholder="请输入收货上架周期"
                  filterable
                  class="yellow-border"
                >
                  <template slot="append">天</template>
                </el-input>
              </div>
            </el-form-item>
          </el-col>

          <el-col :span="7">
            <el-form-item
              :class="calssCom('min_supply_multiple')"
              label="最小供应倍数"
              prop="min_supply_multiple"
            >
              <div
                class="max-width"
                @mouseenter="mouseoverType('min_supply_multiple')"
                @mouseleave="mouseleaveType('min_supply_multiple')"
              >
                <div v-if="showFn('min_supply_multiple')" class="tips">
                  {{ changeObj["min_supply_multiple"] }}
                </div>
                <el-input
                  v-model="formData.min_supply_multiple"
                  :disabled="Object.keys(changeObj).includes('min_supply_multiple')"
                  oninput="value=value.replace(/[^\d]/g,'')"
                  clearable
                  placeholder="请输入最小供应倍数"
                  filterable
                  class="yellow-border"
                />
              </div>
            </el-form-item>
          </el-col>

          <el-col :span="7">
            <el-form-item
              :class="calssCom('max_order_quantity')"
              label="单次最大下单量"
              prop="max_order_quantity"
            >
              <div
                class="max-width"
                @mouseenter="mouseoverType('max_order_quantity')"
                @mouseleave="mouseleaveType('max_order_quantity')"
              >
                <div v-if="showFn('max_order_quantity')" class="tips">
                  {{ changeObj["max_order_quantity"] }}
                </div>
                <el-input
                  v-model="formData.max_order_quantity"
                  :disabled="Object.keys(changeObj).includes('max_order_quantity')"
                  oninput="value=value.replace(/[^\d]/g,'')"
                  clearable
                  placeholder="请输入单次最大下单量"
                  filterable
                  class="yellow-border"
                />
              </div>
            </el-form-item>
          </el-col>

          <el-col :span="7">
            <el-form-item
              :class="calssCom('internal_material_safe_stock_num')"
              label="内包安全库存"
              prop="internal_material_safe_stock_num"
            >
              <div
                class="max-width"
                @mouseenter="mouseoverType('internal_material_safe_stock_num')"
                @mouseleave="mouseleaveType('internal_material_safe_stock_num')"
              >
                <div v-if="showFn('internal_material_safe_stock_num')" class="tips">
                  {{ changeObj["internal_material_safe_stock_num"] }}
                </div>
                <el-input
                  v-model="formData.internal_material_safe_stock_num"
                  :disabled="Object.keys(changeObj).includes('internal_material_safe_stock_num')"
                  oninput="value=value.replace(/[^\d]/g,'')"
                  clearable
                  placeholder="请输入内包安全库存"
                  filterable
                  class="yellow-border"
                />
              </div>
            </el-form-item>
          </el-col>
        </el-row>
      </el-collapse-item>

      <!-- <el-collapse-item name="6">
        <template slot="title">
          <div class="w100 title">
            <div class="green">#净需求计算</div>
          </div>
        </template>

      </el-collapse-item> -->
      <el-collapse-item name="7">
        <template slot="title">
          <div class="w100 title">
            <div class="green">#其他</div>
          </div>
        </template>
        <el-row :gutter="10">
          <el-col :span="7">
            <el-form-item
              :class="calssCom('safety_stock')"
              label="安全库存"
              prop="safety_stock"
            >
              <div
                class="max-width"
                @mouseenter="mouseoverType('safety_stock')"
                @mouseleave="mouseleaveType('safety_stock')"
              >
                <div v-if="showFn('safety_stock')" class="tips">
                  {{ changeObj["safety_stock"] }}
                </div>
                <el-input
                  v-model="formData.safety_stock "
                  :disabled="Object.keys(changeObj).includes('safety_stock')"
                  clearable
                  placeholder="请输入"
                  filterable
                  class="yellow-border"
                />
              </div>
            </el-form-item>
          </el-col>
          <el-col :span="7">
            <el-form-item
              :class="calssCom('max_stock')"
              label="最大库存水平"
              prop="max_stock  "
            >
              <div
                class="max-width"
                @mouseenter="mouseoverType('max_stock')"
                @mouseleave="mouseleaveType('max_stock')"
              >
                <div v-if="showFn('max_stock') " class="tips">
                  {{ changeObj["max_stock"] }}
                </div>
                <el-input
                  v-model="formData.max_stock "
                  :disabled="Object.keys(changeObj).includes('max_stock')"
                  clearable
                  placeholder="请输入"
                  filterable
                  class="yellow-border"
                />
              </div>
            </el-form-item>
          </el-col>
          <el-col :span="7">
            <el-form-item
              :class="calssCom('service_level')"
              label="有货率"
              prop="service_level"
            >
              <div
                class="max-width"
                @mouseenter="mouseoverType('service_level')"
                @mouseleave="mouseleaveType('service_level')"
              >
                <div v-if="showFn('service_level')" class="tips">
                  {{ changeObj["service_level"] }}
                </div>
                <el-select
                  v-model="formData.service_level"
                  v-trim
                  :disabled="Object.keys(changeObj).includes('service_level')"
                  placeholder="有货率"
                  filterable
                  clearable
                >
                  <el-option
                    v-for="item in baseInfo.stockplan_safety_factor_tbl"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>
              </div>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="10">
          <el-col :span="7">
            <el-form-item
              :class="calssCom('expiration_date')"
              label="有效期"
              prop="expiration_date"
            >
              <div
                class="max-width"
                @mouseenter="mouseoverType('expiration_date')"
                @mouseleave="mouseleaveType('expiration_date')"
              >
                <div v-if="showFn('expiration_date')" class="tips">
                  {{ changeObj["expiration_date"] }}
                </div>
                <el-date-picker
                  v-model="formData.expiration_date"
                  :disabled="+type!== 1"
                  :class="expiration_date"
                  :picker-options="timeOption"
                  type="date"
                  value-format="yyyy-MM-dd"
                  filterable
                  clearable
                  class="yellow-border "
                  placeholder="选择日期"
                />
              </div>
            </el-form-item>
          </el-col>
          <el-col v-if="isShowDefaultBom" :span="7">
            <el-form-item
              :class="calssCom('default_oak_bom_code')"
              label="默认BOM"
              prop="default_oak_bom_code"
            >
              <div
                class="max-width"
                @mouseenter="mouseoverType('default_oak_bom_code')"
                @mouseleave="mouseleaveType('default_oak_bom_code')"
              >
                <div v-if="showFn('default_oak_bom_code')" class="tips">
                  {{ changeObj["default_oak_bom_code"] }}
                </div>
                <el-select
                  v-model="formData.default_oak_bom_code"
                  v-trim
                  clearable
                  placeholder="默认BOM"
                  filterable
                >
                  <el-option
                    v-for="item in defaultBomList"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  />
                </el-select>
              </div>
            </el-form-item>
          </el-col>
          <el-col :span="7">
            <el-form-item
              :class="calssCom('mrp_goods_stage')"
              label="货品阶段"
              prop="mrp_goods_stage"
            >
              <div
                class="max-width"
                @mouseenter="mouseoverType('mrp_goods_stage')"
                @mouseleave="mouseleaveType('mrp_goods_stage')"
              >
                <div v-if="showFn('mrp_goods_stage')" class="tips">
                  {{ changeObj["mrp_goods_stage"] }}
                </div>
                <el-select
                  v-model="formData.mrp_goods_stage"
                  v-trim
                  :disabled="Object.keys(changeObj).includes('mrp_goods_stage')"
                  clearable
                  placeholder="货品阶段"
                  filterable
                  @change="changeMrpGoodsStage"
                >
                  <el-option
                    v-for="item in baseInfo.mrp_goods_stage"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>
              </div>
            </el-form-item>
          </el-col>
          <el-col :span="7">
            <el-form-item
              :class="calssCom('planned_delisting_date')"
              label="计划下市时间"
              prop="planned_delisting_date"
            >
              <div
                class="max-width"
                @mouseenter="mouseoverType('planned_delisting_date')"
                @mouseleave="mouseleaveType('planned_delisting_date')"
              >
                <div v-if="showFn('planned_delisting_date')" class="tips">
                  {{ changeObj["planned_delisting_date"] }}
                </div>
                <el-date-picker
                  v-model="formData.planned_delisting_date"
                  :disabled="Object.keys(changeObj).includes('planned_delisting_date')"
                  :class="expiration_date"
                  :picker-options="timeOption"
                  type="date"
                  value-format="yyyy-MM-dd"
                  filterable
                  clearable
                  class="yellow-border"
                  placeholder="选择计划下市时间"
                />
              </div>
            </el-form-item>
          </el-col>
        </el-row>
      </el-collapse-item>
    </el-collapse>
  </el-form>
</template>
<script>
import { mouseoverType, mouseleaveType, filterObjKeys, getMasterBaseData, getChangeApplyCurrentFiled, getLockInfo } from '@/components/CommonMasterData/goodsFile.js'
import { GetUserList } from '@/api/system'
import {
  GetFactory,
  GetMaterialMrpProducts,
  GetBomForMrpMaterial
} from '@/api/product'
export default {
  name: 'CmtMaterialDetail',
  props: {
    type: {
      type: [String, Number],
      default: ''
    },
    /*eslint-disable */
    operation_type: {
      type: [String],
      default: ''
    },
    applyId: {
      type: [String, Number],
      default: ''
    }
  },
  data() {
    return {
      brandList: [],
      userList: [],
      initBrandList: [],
      defaultBomList: [],
      objSpec: {}, // 远程搜索物料对应对象
      isShowDefaultBom: false, // 默认bom是否展示
      submitLoading: false,
      submitReviewLoading: false,
      redList: [], // 红色标识
      mrpList: [],
      changeObj: {},
      changeObjRed: {},
      changeObjYellow: {},
      baseInfo: {},
      objFormStatus: {
        10: '禁用',
        20: '草稿',
        30: '审批中',
        40: '正常'
      },
      formData: {
        mrp_time_bound: 10,
        factory_id: 1,
        status: 20,
        mrp_type: 'PD',
        batch_size: 'EX',
        planned_delivery_days: 0,
        receiving_processing_days: 0,
        safety_days: 0,
        shelve_days: 0
      },
      visible: {}, // 用于存储哪些字段应当显示
      show_brand_code: false,
      show_abc_flag: false,
      show_mrp_type: false,
      show_batch_size: false,
      show_purchase_way: false,
      show_default_oak_bom_code: false,

      show_oak_spec_no: false,
      show_status: false,
      show_factory_id: false,
      show_unit: false,
      show_purchase_group: false,
      show_mrp_controller_id: false,
      show_mrp_time_bound: false,
      show_location: false,
      show_rounded_value: false,
      show_min_batch_size: false,
      show_special_procurement: false,

      show_scheduling_margin_key: false,
      show_safety_days: false,
      show_receiving_processing_days: false,
      show_planned_delivery_days: false,
      show_quota_arrangement: false,
      // 其他
      show_safety_stock: false,
      show_max_stock: false,
      show_service_level: false,
      show_expiration_date: false,

      rules: {
        mrp_goods_stage: [
          { required: true, message: '请选择货品阶段', trigger: 'blur' }
        ],
        oak_spec_no: [
          { required: true, message: '请填写物料名称', trigger: 'blur' }
        ],
        factory_id: [
          { required: true, message: '请填写工厂', trigger: 'blur' }
        ],
        unit: [
          { required: true, message: '请填写基础计量单位', trigger: 'blur' }
        ],

        abc_flag: [
          { required: true, message: '请选择ABC标识', trigger: 'blur' }
        ],
        mrp_type: [
          { required: true, message: '请选择MRP类型', trigger: 'blur' }
        ],
        mrp_time_bound: [
          { required: true, message: '请填写计划的时界', trigger: 'blur' }
        ],
        mrp_controller_id: [
          { required: true, message: '请填写MRP控制员', trigger: 'blur' }
        ],
        batch_size: [
          { required: true, message: '请填写批量大小', trigger: 'blur' }
        ],

        rounded_value: [
          { required: true, message: '请填写舍入值', trigger: 'blur' }
        ],
        min_batch_size: [
          { required: true, message: '请填写最小批量大小', trigger: 'blur' }
        ],
        purchase_way: [
          { required: true, message: '请填写采购类型', trigger: 'blur' }
        ]
        // receiving_processing_days: [
        //   { required: true, message: '请填写生产检验周期', trigger: 'blur' }
        // ],
        // safety_days: [
        //   { required: true, message: '请填写运输提前期', trigger: 'blur' }
        // ]
      },
      activeNames: ['0', '1', '2', '3', '4', '5', '6', '7'],
      arrTransferInt: ['mrp_controller_id', 'factory_id'],
      timeOption: {
        disabledDate: date => {
          return date.getTime() <= new Date().getTime()
        }
      }
    }
  },
  computed: {
  // 单据状态为正常
    isFormNormal() {
      return this.formData.status === 40
    },
    expiration_date() {
      return this.$route.query.order_id ? '' : 'width'
    },
    calssCom() {
      return function(key) {
        const class1 = this.redList.includes(key) ? 'red' : ''
        const class2 = (this.operation_type !== 'view' && Object.keys(this.changeObj).includes(key)) ? 'yellow' : ''
        return [class1, class2]
      }
    }
  },
  watch: {
    operation_type: {
      handler: function(newVal, oldVal) {
        if (newVal === 'view' && this.type === '2') {
          this.changeObj = this.changeObjRed
        }
        if (newVal === 'edit') {
          this.changeObj = this.filterObjKeys(this.changeObjYellow, this.redList)
          const { oak_spec_no } = this.formData
          const matchedItem = this.mrpList.find(item => item.oakSpecNo === oak_spec_no)
          if (matchedItem && this.shouldFetchBom(matchedItem) && this.defaultBomList.length === 1) {
            this.$set(this.formData, 'default_oak_bom_code', this.defaultBomList[0].value)
          }
        }
      },
      immediate: true,
      deep: true
    }
  },

  created() {
    this.initInfo()
  },
  methods: {
    mouseoverType,
    mouseleaveType,
    filterObjKeys,
    getMasterBaseData,
    getChangeApplyCurrentFiled,
    getLockInfo,
    showFn(type, status) {
      return this.visible[type] || false
    },
    changeMrpGoodsStage(value) {
      if (['4', '5'].includes(value)) {
        this.$set(this.formData, 'mrp_type', 'ND')
      }
    },
    changeFactory() {
      this.$set(this.formData, 'oak_spec_no', '')
      this.mrpList = []
    },
    getUserList(query) {
      GetUserList({ user_name: query, page_size: 30, page_no: 1 }).then(response => {
        if (response.data.res_status_code === '0') {
          this.userList = response.data.res_content.data_list
          this.userList.forEach(item => {
            item.id = Number(item.id)
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 用户远程搜索
     * @param {*} query
     * @return {*}
     */
    remoteUser(query) {
      if (query) {
        this.getUserList(query)
      } else {
        this.userList = []
      }
    },
    async changeOakSpec() {
      const { oak_spec_no } = this.formData
      const matchedItem = this.mrpList.find(item => item.oakSpecNo === oak_spec_no)

      if (!matchedItem) {
        this.quantity = 0
        return
      }

      this.updateMatchedItemDetails(matchedItem)
      if (this.shouldFetchBom(matchedItem)) {
        await this.fetchBomForMrpMaterial(matchedItem)
      }
    },

    updateMatchedItemDetails(matchedItem) {
      const {quantity, material_category, mapleUnitName } = matchedItem
      this.objSpec = matchedItem
      this.quantity = Number(quantity)
      this.isShowDefaultBom = ['001', '002'].includes(material_category)
      this.formData.unit = mapleUnitName || ''
    },

    shouldFetchBom(matchedItem) {
      return (this.type < 2 || this.operation_type === 'edit') && ['001', '002'].includes(matchedItem.material_category)
    },

    async fetchBomForMrpMaterial(matchedItem) {
      try {
        const { oakSpecNo } = matchedItem
        const { data } = await GetBomForMrpMaterial({ oak_spec_no: oakSpecNo })
        if (data.res_status_code === '0') {
          this.defaultBomList = data.res_content
          this.updateBomRulesAndValue()
          this.$nextTick(() => {
            this.$refs['ruleForm'].clearValidate()
          }
          )
        } else {
          this.$message({
            type: 'error',
            message: data.res_message
          })
        }
      } catch (error) {
        this.$message({
          type: 'error',
          message: '发生错误，请稍后再试'
        })
      }
    },

    updateBomRulesAndValue(matchedItem) {
      if (this.isShowDefaultBom && this.defaultBomList.length > 0) {
        this.$set(this.rules, 'default_oak_bom_code', [
          { required: true, message: '请选择Bom', trigger: ['blur', 'change'] }
        ])
        if (matchedItem && this.shouldFetchBom(matchedItem) && this.defaultBomList.length === 1) {
          this.$set(this.formData, 'default_oak_bom_code', this.defaultBomList[0].value)
        }
      } else {
        this.$set(this.rules, 'default_oak_bom_code', [])
        this.$set(this.formData, 'default_oak_bom_code', '')
      }
    },

    changeOakSpecFormat() {
      if (this.formData.oak_spec_no) {
        const arr = this.mrpList.filter(item => item.oakSpecNo === this.formData.oak_spec_no)
        if (arr) {
          const obj = arr[0]
          this.objSpec = obj || {}
        }
      } else {
        this.quantity = 0
      }
    },
    formatData() {
      this.arrTransferInt.forEach(key => {
        if (this.formData[key] && this.formData[key] !== null) {
          this.formData[key] = Number(this.formData[key])
        }
      })
      this.remoteMrpProducts(this.formData.goods_name, 'format')
      this.remoteUser(this.formData.mrp_controller_name)
      this.$emit('finish')
    },
    initInfo() {
      const codeTypeStr = 'mrp_abc_flag,mrp_type,mrp_batch_size,mrp_purchase_way,stockplan_safety_factor_tbl,mrp_goods_stage'
      this.getMasterBaseData(codeTypeStr)
      GetFactory().then(response => {
        if (response.data.res_status_code === '0') {
          this.baseInfo.factory = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getBomForMrpMaterial(oak_spec_no) {
      this.isShowDefaultBom = true
      GetBomForMrpMaterial({ oak_spec_no }).then(res => {
        if (res.data.res_status_code === '0') {
          this.defaultBomList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    async initFormData(formData) {
      const { service_level, oak_spec_no, material_category } = formData
      if (service_level) {
        formData.service_level = service_level + '0'
      }
      if (oak_spec_no) {
        formData['oakSpecNo'] = oak_spec_no
      }
      if (material_category === '001' || material_category === '002') {
        this.isShowDefaultBom = true
        this.fetchBomForMrpMaterial(formData)
      }
      const obj = {}
      getLockInfo(formData.id, 4).then(res => {
        const changeArr = res.data.res_content
        changeArr.forEach(item => {
          const key = item.value
          this.changeObjYellow[key] = item.title
        })
        if (this.applyId) {
        // 查询当前变更字段
          this.getChangeApplyCurrentFiled(this.applyId)
            .then(res => {
              this.redList = res.data.res_content.map(item => item.value)
              const changeArr = res.data.res_content
              changeArr.forEach(item => {
                const key = item.value
                obj[key] = item.current_value
                if (key === 'mrp_controller_id') {
                  obj.mrp_controller_name = item.current_value_text
                }
                this.changeObjRed[key] = item.title
              })
              // 根据变更字段更新
              this.formData = { ...formData, ...obj }
              this.formatData()
            }).catch(function(err) {
              console.log(err)
            })
        } else {
          this.formData = formData
          this.formatData()
        }
      })
    },
    // 提交
    submitForm() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          if (this.quantity) {
            const count = this.formData.rounded_value % this.quantity
            if (count !== 0) {
              this.$message.error(`箱规是${this.quantity}，舍入值需为箱规的自然数倍数`)
              return
            }
            const countOther = this.formData.min_batch_size % this.formData.rounded_value
            if (countOther !== 0 && this.formData.min_batch_size !== 1) {
              this.$message.error(`舍入值是${this.formData.min_batch_size}，最小批量大小需为箱规的自然数倍数`)
              return
            }
          }
          this.$emit('saveCmtDetail', this.formData)
        } else {
          return false
        }
      })
    },
    /**
     * @description: 品牌远程搜索
     * @param {*} query
     * @return {*}
     */
    remoteMrpProducts(query, type) {
      if (query) {
        this.GetMrpProducts(query, type)
      } else {
        this.mrpList = []
      }
    },
    // 根据品牌code获取对应名称
    GetMrpProducts(material_info, formatType) {
      const type = Number(this.type) === 1 ? 0 : 1
      if (!this.formData.factory_id) {
        this.$message.error('请先选择工厂')
        return
      }
      const params = { factory_id: this.formData.factory_id, material_info, type }
      GetMaterialMrpProducts(params).then(res => {
        if (res.data.res_status_code === '0') {
          this.mrpList = res.data.res_content
          if (formatType === 'format') {
            this.changeOakSpecFormat()
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    }
  }
}

</script>
<style lang="scss" scoped>
::v-deep .el-form-item__content {
  display: flex;
  align-items: center;
}
.el-form-item--mini .el-form-item__label {
  line-height: 28px;
}

.mrp-name{
::v-deep .el-select-dropdown {
 left:0 !important
}
}
::v-deep .el-collapse-item__content{
  padding-top:15px
}
.warn-col{
line-height: 28px
}
.warn-icon{
  position: absolute;
    left: 102%;
}
.common-waring-area {
  margin-bottom: 22px;
}
.max-width {
  width: 100%;
  /deep/ .el-select{
    width:100%
  }
    /deep/ .el-input-number{
       width:100%
    }
}
.green{
 color:#008080
}

.width {
  width: 100%;
}
</style>
