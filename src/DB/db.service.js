export const findOne = ({
  model,
  filter = {},
  select = "",
  populate = [],
} = {}) => {
  return model.findOne(filter).select(select).populate(populate);
};
// export const findByID = ({ model, id } = {}) => {
//   return model.findById(id);
// }
export const create = async ({
  model,
  data = [{}],
  options = { validateBeforeSave: true },
}) => {
  return await model.create( data, options);
};

