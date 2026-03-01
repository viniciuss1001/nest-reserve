import { IsEmail, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class CreateGuestDto {
	@IsString()
	@IsNotEmpty()
	name: string

	@IsEmail()
	email: string

	@IsString()
	@IsNotEmpty()
	phone: string

	@IsOptional()
	@IsString()
	document?: string;
}