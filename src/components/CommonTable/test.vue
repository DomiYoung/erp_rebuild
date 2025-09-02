<!--
 * @Author: etong
 * @Date: 2021-08-04 13:47:50
 * @LastEditTime: 2021-08-04 14:46:26
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\components\CommonTable\test.vue
 * Think first, Program later
-->
<template>
  <div class="">
    <template v-if="!isForm || !isEditTypeTable || !item.field_input_type">
      <!-- 前后端请根据实际情况手动配置 -->
      <!-- 需要特殊处理的行 -->
      <template v-if="item.is_slot > 0">
        <!-- 具名插槽 当isSlot为1 需要特殊 处理 name 为field_code -->
        <!--
                eg: 1. 效期 后端返回 开始时间字段 和 结束时间字段
                    2. 需要特殊展示的单号 活动对象等
                    3. 点击事件
                    4. 超链接
                    5. 状态等tag
                    6. 预留 (图片)
                -->
        <slot :name="item.field_code" :row="scope.row" :index="scope.$index" ></slot>
      </template>
      <template v-else>
        <!-- 查看详情的时候 当前字段不可编辑时执行这里 -->
        <span v-if="item.field_input_type" :key="item.field_code+'_'+scope.$index">
          {{
            scope.row[`${item.field_code}_name`]
          }}
        </span>
        <!-- 正常的整数 负数 string -->
        <span v-else-if="!item.field_type || item.field_type === 'string'" :key="item.field_code+'_'+scope.$index">
          {{
            scope.row[item.field_code]
          }}
        </span>
        <!-- 两位小数的 金额 -->
        <span v-else-if="item.field_type === 'number'" :key="item.field_code+'_'+scope.$index">
          {{
            amountFormat(scope.row[item.field_code])
          }}
        </span>
        <!-- 数字(千分符) int -->
        <span v-else-if="item.field_type === 'int'" :key="item.field_code+'_'+scope.$index">
          {{
            number_format(scope.row[item.field_code],0)
          }}
        </span>
        <!-- 数字(千分符) int(6位) -->
        <span v-else-if="item.field_type === 'int6'" :key="item.field_code+'_'+scope.$index">
          {{
            number_format(scope.row[item.field_code],6)
          }}
        </span>
        <!-- 时间(年月日)格式处理 -->
        <span v-else-if="item.field_type === 'datetime'" :key="item.field_code+'_'+scope.$index">
          {{
            parseTime(scope.row[item.field_code],"{y}-{m}-{d}")
          }}
        </span>
        <!-- 时间格式处理 -->
        <span v-else-if="item.field_type === 'time'" :key="item.field_code+'_'+scope.$index">
          {{
            parseTime(scope.row[item.field_code])
          }}
        </span>
        <!-- 百分比格式处理 -->
        <span
          v-else-if="item.field_type === 'percent'"
          :key="item.field_code+'_'+scope.$index"
        >
          {{ scope.row[item.field_code] * 100 }}%
        </span>
        <!-- 内外部链接 -->
        <el-link
          v-else-if="/erLink/.test(item.field_type)&&scope.row[item.field_code]"
          :key="item.field_code+'_'+scope.$index"
          :href="renderLink(scope.row[item.field_code], item, scope.row)"
          :target="item.field_type === 'outerLink'?'_blank':''"
          type="primary"
          style="line-height:16px;vertical-align: baseline;"
        >
          {{ convertStringToObj(item['memo'])['linkLabel'] || scope.row[item.field_code] }}
        </el-link>
        <!-- 图片 -->
        <el-image
          v-else-if="item.field_type==='pic'&&scope.row[item.field_code]"
          :key="item.field_code+'_'+scope.$index"
          :src="scope.row[item.field_code]?BASE_CDN_API+scope.row[item.field_code]:''"
          :alt="scope.row[item.field_code]||''"
          fit="scale-down"
        />
        <span v-else :key="item.field_code+'_'+scope.$index">{{ scope.row[item.field_code] }}</span>
      </template>
    </template>
    <template v-else>
      <template v-if="!item.field_input_type && !isEditTypeTable">
        <!-- 前后端请根据实际情况手动配置 -->
        <!-- 需要特殊处理的行 -->
        <CommonTableItem :item="item" :scope-row="scope" />
        <template v-if="item.is_slot > 0">
          <!-- 具名插槽 当isSlot为1 需要特殊 处理 name 为field_code -->
          <!--
                eg: 1. 效期 后端返回 开始时间字段 和 结束时间字段
                    2. 需要特殊展示的单号 活动对象等
                    3. 点击事件
                    4. 超链接
                    5. 状态等tag
                    6. 预留 (图片)
                -->
          <slot :name="item.field_code" :row="scope.row" :index="scope.$index+'_'+scope.$index" ></slot>
        </template>
        <template v-else>
          <!-- 正常的整数 负数 string -->
          <span v-if="!item.field_type || item.field_type === 'string'" :key="item.field_code+'_'+scope.$index">
            {{
              scope.row[item.field_code]
            }}
          </span>
          <!-- 两位小数的 金额 -->
          <span v-else-if="item.field_type === 'number'" :key="item.field_code+'_'+scope.$index">
            {{
              amountFormat(scope.row[item.field_code])
            }}
          </span>
          <!-- 数字(千分符) int -->
          <span v-else-if="item.field_type === 'int'" :key="item.field_code+'_'+scope.$index">
            {{
              number_format(scope.row[item.field_code],0)
            }}
          </span>
          <!-- 数字(千分符) int(6位) -->
          <span v-else-if="item.field_type === 'int6'" :key="item.field_code+'_'+scope.$index">
            {{
              number_format(scope.row[item.field_code],6)
            }}
          </span>
          <!-- 时间(年月日)格式处理 -->
          <span v-else-if="item.field_type === 'datetime'" :key="item.field_code+'_'+scope.$index">
            {{
              parseTime(scope.row[item.field_code],"{y}-{m}-{d}")
            }}
          </span>
          <!-- 时间格式处理 -->
          <span v-else-if="item.field_type === 'time'" :key="item.field_code+'_'+scope.$index">
            {{
              parseTime(scope.row[item.field_code])
            }}
          </span>
          <!-- 百分比格式处理 -->
          <span
            v-else-if="item.field_type === 'percent'"
            :key="item.field_code+'_'+scope.$index"
          >
            {{ scope.row[item.field_code] * 100 }}%
          </span>
          <el-link
            v-else-if="/erLink/.test(item.field_type)"
            :key="item.field_code+'_'+scope.$index"
            :href="renderLink(scope.row[item.field_code], item, scope.row)"
            :target="item.field_type === 'outerLink'?'_blank':''"
            type="primary"
            style="line-height:16px;vertical-align: baseline;">
            {{ convertStringToObj(item['memo'])['linkLabel'] || scope.row[item.field_code] }}
          </el-link>
          <el-image
            v-else-if="item.field_type==='pic'&&scope.row[item.field_code]"
            :key="item.field_code+'_'+scope.$index"
            :src="scope.row[item.field_code]?BASE_CDN_API+scope.row[item.field_code]:''"
            :alt="scope.row[item.field_code]||''"
            fit="scale-down"
          />
          <span v-else :key="item.field_code+'_'+scope.$index">{{ scope.row[item.field_code] }}</span>
        </template>
      </template>
      <template v-else>
        <jj-form-item
          :key="scope.$index[item.field_code]+'_'+scope.$index"
          :item="typeToObject(item.field_value_type || 'input', scope.row, item)"
          v-bind="typeToObject(item.field_value_type || 'input', scope.row, item)"
          :value="scope.row[item.field_code]"
          @input="handleInput($event, item.field_code, scope.row)"
        />
      </template>
    </template>
  </div>
</template>

<script>

export default {
  name: '',
  components: {
  },
  directives: {
  },
  props: {
  },
  data() {
    return {

    }
  },
  computed: {},
  watch: {},
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {

  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {

  },
  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {},
  methods: {

  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>

</style>
